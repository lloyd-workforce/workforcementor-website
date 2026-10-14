// Gmail integration for Workforce Mentor contact notifications
import { google } from 'googleapis';
import { BLUEPRINT_REVIEWER_EMAIL } from "./config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-mail',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Gmail not connected');
  }
  return accessToken;
}

async function getUncachableGmailClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.gmail({ version: 'v1', auth: oauth2Client });
}

async function getLocationFromIp(ip: string): Promise<string> {
  try {
    // Skip localhost/private IPs
    if (ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.') || ip === 'Unknown') {
      return 'Local/Private Network';
    }
    
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,regionName,city,isp`);
    const data = await response.json();
    
    if (data.status === 'success') {
      return `${data.city}, ${data.regionName}, ${data.country} (ISP: ${data.isp})`;
    }
    return 'Location unavailable';
  } catch (error) {
    console.error('Failed to fetch IP location:', error);
    return 'Location lookup failed';
  }
}

function generateVCard(data: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  address?: string | null;
}): string {
  const nameParts = data.name.trim().split(' ');
  const lastName = nameParts.length > 1 ? nameParts.pop() : '';
  const firstName = nameParts.join(' ');
  
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${data.name}`,
    `N:${lastName};${firstName};;;`,
    `EMAIL;TYPE=INTERNET:${data.email}`,
  ];
  
  if (data.phone) {
    lines.push(`TEL;TYPE=WORK,VOICE:${data.phone}`);
  }
  
  if (data.company) {
    lines.push(`ORG:${data.company}`);
  }
  
  if (data.address) {
    const escapedAddress = data.address.replace(/\n/g, '\\n').replace(/,/g, '\\,');
    lines.push(`ADR;TYPE=WORK:;;${escapedAddress};;;;`);
  }
  
  lines.push('END:VCARD');
  
  return lines.join('\r\n');
}

const interestLabels: Record<string, string> = {
  learner: "Learner",
  sme: "Subject Matter Expert",
  customer: "Customer",
  sage: "Sage - AI-Powered Workforce Training",
  investor: "Investor"
};

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  address?: string | null;
  interests?: string[] | null;
  message: string;
}, clientIp: string) {
  const gmail = await getUncachableGmailClient();
  
  // Get location from IP address
  const location = await getLocationFromIp(clientIp);
  
  // Format interests
  const formattedInterests = data.interests && data.interests.length > 0
    ? data.interests.map(i => interestLabels[i] || i).join(", ")
    : "Not specified";
  
  // Generate vCard
  const vcard = generateVCard(data);
  const vcardBase64 = Buffer.from(vcard).toString('base64');
  const vcardFilename = `${data.name.replace(/[^a-zA-Z0-9]/g, '_')}.vcf`;
  
  const emailContent = `New ProMentra Early Access Request

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not provided'}
Interested in: ${formattedInterests}

Message:
${data.message}

---
Sender Information:
IP Address: ${clientIp}
Location: ${location}

This notification was sent from the Workforce Mentor website contact form.

A vCard (.vcf) file is attached for easy import into Outlook or other contact managers.`;

  const boundary = `boundary_${Date.now()}`;
  
  const message = [
    'From: admin@workforcementor.com',
    'To: lloyd@workforcementor.com',
    'Subject: New ProMentra Early Access Request',
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=utf-8',
    '',
    emailContent,
    '',
    `--${boundary}`,
    `Content-Type: text/vcard; name="${vcardFilename}"`,
    'Content-Transfer-Encoding: base64',
    `Content-Disposition: attachment; filename="${vcardFilename}"`,
    '',
    vcardBase64,
    '',
    `--${boundary}--`
  ].join('\r\n');

  const encodedMessage = Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedMessage
    }
  });
}

export async function sendConfirmationEmail(data: {
  name: string;
  email: string;
}) {
  const gmail = await getUncachableGmailClient();
  
  const firstName = data.name.split(' ')[0];
  
  const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
    <!-- Header -->
    <tr>
      <td style="background-color: #1e3a5f; padding: 30px 40px; text-align: center;">
        <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">ProMentra</h1>
        <p style="margin: 8px 0 0 0; color: #94a3b8; font-size: 14px;">AI-Powered Workforce Training & Mentoring</p>
      </td>
    </tr>
    
    <!-- Body -->
    <tr>
      <td style="padding: 40px; border-top: 3px solid #3b82f6;">
        <p style="margin: 0 0 20px 0; color: #374151; font-size: 16px; line-height: 1.6;">
          Hi ${firstName},
        </p>
        <p style="margin: 0 0 20px 0; color: #374151; font-size: 16px; line-height: 1.6;">
          Thank you for your early access request. We're excited to have you involved and appreciate your interest in helping shape ProMentra into a platform that genuinely supports educators and learners.
        </p>
        <p style="margin: 0 0 20px 0; color: #374151; font-size: 16px; line-height: 1.6;">
          Your feedback will directly influence how we design, refine, and prioritize features as we move forward.
        </p>
        <p style="margin: 0 0 30px 0; color: #374151; font-size: 16px; line-height: 1.6;">
          We'll be in touch soon with next steps and updates on our progress.
        </p>
        <p style="margin: 0; color: #374151; font-size: 16px; line-height: 1.6;">
          Best regards,<br>
          <strong>The ProMentra Team</strong>
        </p>
      </td>
    </tr>
    
    <!-- Footer -->
    <tr>
      <td style="background-color: #f8fafc; padding: 20px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
        <p style="margin: 0; color: #6b7280; font-size: 12px;">
          ProMentra - Empowering workforce development through AI-driven learning and mentorship.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const message = [
    'From: admin@workforcementor.com',
    `To: ${data.name} <${data.email}>`,
    'Subject: Thank You for Your Early Access Request - ProMentra',
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=utf-8',
    '',
    htmlContent
  ].join('\r\n');

  const encodedConfirmation = Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedConfirmation
    }
  });
}

// --- Newsletter notification ---

const segmentLabels: Record<string, string> = {
  churn: "Reducing Employee Churn",
  training: "Cutting Training Costs",
  lms: "Adding AI to Our LMS",
  retention: "Capturing Expert Knowledge",
};

export async function sendNewsletterNotification(data: {
  email: string;
  segments: string[];
}, clientIp: string) {
  const gmail = await getUncachableGmailClient();

  const location = await getLocationFromIp(clientIp);

  const formattedSegments = data.segments
    .map(s => segmentLabels[s] || s)
    .join(", ");

  const emailContent = `New Newsletter Subscription

Email: ${data.email}
Selected Topics: ${formattedSegments}

---
Subscriber Information:
IP Address: ${clientIp}
Location: ${location}

This notification was sent from the Workforce Mentor website newsletter sign-up.`;

  const newsletterMsg = [
    'From: admin@workforcementor.com',
    'To: lloyd@workforcementor.com',
    'Subject: New Newsletter Subscriber - Workforce Mentor',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    '',
    emailContent
  ].join('\r\n');

  const encodedNewsletter = Buffer.from(newsletterMsg)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedNewsletter
    }
  });
}

export async function sendNewsletterWelcomeEmail(data: {
  email: string;
}) {
  const gmail = await getUncachableGmailClient();

  const htmlContent = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Welcome to Workforce Mentor</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #f1f5f9; }
    @media screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
      .fluid { max-width: 100% !important; height: auto !important; }
      .stack-column { display: block !important; width: 100% !important; }
      .mobile-padding { padding-left: 24px !important; padding-right: 24px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="display: none; max-height: 0; overflow: hidden; font-size: 1px; line-height: 1px; color: #f1f5f9;">
    You're in — here's what to expect every Tuesday from Workforce Mentor.
  </div>
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f1f5f9;">
    <tr>
      <td align="center" style="padding: 40px 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="560" class="email-container" style="max-width: 560px; width: 100%;">
          <tr>
            <td align="center" style="padding: 0 0 32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size: 18px; font-weight: 700; color: #0f172a; letter-spacing: -0.01em; font-family: Georgia, 'Times New Roman', serif;">
                    Workforce Mentor
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.06);">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="height: 4px; background: linear-gradient(90deg, #0d6b4f, #10b981); font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>
              </table>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td class="mobile-padding" style="padding: 40px 44px 36px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="font-size: 28px; font-weight: 700; color: #0f172a; line-height: 1.2; font-family: Georgia, 'Times New Roman', serif; padding-bottom: 8px;">
                          You're in. Welcome aboard.
                        </td>
                      </tr>
                      <tr>
                        <td style="font-size: 16px; color: #475569; line-height: 1.6; padding-bottom: 28px;">
                          Thanks for subscribing to the Workforce Mentor newsletter. Every Tuesday, you'll get one focused email &mdash; no fluff, no filler &mdash; with insights you can actually use.
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #0d6b4f; padding-bottom: 14px;">
                          Here's what to expect
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="padding-bottom: 14px;">
                      <tr>
                        <td width="32" valign="top" style="padding-top: 2px;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="width: 24px; height: 24px; background-color: #ecfdf5; border-radius: 50%; text-align: center; font-size: 13px; color: #0d6b4f; font-weight: 700; line-height: 24px;">&#10003;</td>
                            </tr>
                          </table>
                        </td>
                        <td style="font-size: 15px; color: #334155; line-height: 1.5; padding-left: 10px;">
                          <strong style="color: #0f172a;">Expert voices.</strong> Insights from retired industry pros on what actually works in on-the-job training.
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="padding-bottom: 14px;">
                      <tr>
                        <td width="32" valign="top" style="padding-top: 2px;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="width: 24px; height: 24px; background-color: #ecfdf5; border-radius: 50%; text-align: center; font-size: 13px; color: #0d6b4f; font-weight: 700; line-height: 24px;">&#10003;</td>
                            </tr>
                          </table>
                        </td>
                        <td style="font-size: 15px; color: #334155; line-height: 1.5; padding-left: 10px;">
                          <strong style="color: #0f172a;">Actionable playbooks.</strong> Not theory &mdash; real frameworks you can put to work this week.
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="padding-bottom: 28px;">
                      <tr>
                        <td width="32" valign="top" style="padding-top: 2px;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td style="width: 24px; height: 24px; background-color: #ecfdf5; border-radius: 50%; text-align: center; font-size: 13px; color: #0d6b4f; font-weight: 700; line-height: 24px;">&#10003;</td>
                            </tr>
                          </table>
                        </td>
                        <td style="font-size: 15px; color: #334155; line-height: 1.5; padding-left: 10px;">
                          <strong style="color: #0f172a;">Early access.</strong> Be first in line for ProMentra&#8482; pilots and partner pricing.
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="height: 1px; background-color: #e2e8f0; font-size: 0; line-height: 0;">&nbsp;</td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding-top: 28px; font-size: 15px; color: #475569; line-height: 1.6;">
                          Your first issue lands <strong style="color: #0f172a;">this coming Tuesday</strong>. We're glad you're here.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px 0 0;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center" style="font-size: 14px; color: #64748b; line-height: 1.6; padding-bottom: 8px;">
                    <a href="https://workforcementor.com" style="color: #0d6b4f; text-decoration: none; font-weight: 600;">workforcementor.com</a>
                    &nbsp;&nbsp;&middot;&nbsp;&nbsp;
                    <a href="https://linkedin.com/company/workforcementor" style="color: #0d6b4f; text-decoration: none; font-weight: 600;">LinkedIn</a>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="font-size: 12px; color: #94a3b8; line-height: 1.6; padding-bottom: 6px;">
                    Workforce Mentor Inc.<br />
                    Bellevue, WA
                  </td>
                </tr>
                <tr>
                  <td align="center" style="font-size: 12px; color: #94a3b8; line-height: 1.6; padding-bottom: 16px;">
                    You're receiving this because you subscribed at workforcementor.com.
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-bottom: 40px;">
                    <a href="https://workforcementor.com" style="display: inline-block; padding: 8px 20px; font-size: 12px; color: #94a3b8; text-decoration: underline; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
                      Unsubscribe from this newsletter
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const welcomeMsg = [
    'From: admin@workforcementor.com',
    `To: ${data.email}`,
    'Subject: =?UTF-8?B?' + Buffer.from("You're in. Welcome aboard \u2014 Workforce Mentor").toString('base64') + '?=',
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=utf-8',
    '',
    htmlContent
  ].join('\r\n');

  const encodedWelcome = Buffer.from(welcomeMsg)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: {
      raw: encodedWelcome
    }
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function encodeRawMessage(lines: string[]): string {
  return Buffer.from(lines.join("\r\n"))
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function encodeSubject(subject: string): string {
  return `=?UTF-8?B?${Buffer.from(subject.replace(/[\r\n]+/g, " ")).toString("base64")}?=`;
}

const SAMPLE_BLUEPRINT_ADDRESS = "13110 Northeast 177th Place, #145, Woodinville, WA 98072";
const SAMPLE_BLUEPRINT_FILENAME = "Workforce_Mentor_Blueprint_-_AI_Tutoring_Planner.pdf";

export async function sendSampleBlueprintEmail(data: {
  email: string;
  firstName: string;
  unsubscribeUrl: string;
}) {
  const assetDirectory = process.env.NODE_ENV === "production" ? "dist/server-assets" : "server/assets";
  const pdf = await readFile(path.resolve(assetDirectory, SAMPLE_BLUEPRINT_FILENAME));
  const boundary = `wm-${randomUUID()}`;
  const firstName = data.firstName.trim();
  const greeting = firstName ? `Hi ${firstName},` : "Hi there,";
  const blueprintUrl = "https://workforcementor.com/blueprint";
  const bullets = [
    ["Three focused agents:", "each does one job well"],
    ["Human approval first:", "people sign off before any agent acts"],
    ["Privacy built in:", "designed to protect children's data"],
    ["A safeguard for every likely failure:", "nothing breaks silently"],
    ["A staged build:", "you decide before each next dollar is spent"],
  ] as const;
  const text = `${greeting}

Your sample Workforce Mentor Blueprint for an AI Tutoring Planner is attached.

It shows how I turn a rough app idea into a buildable plan:
- Three focused agents: each does one job well
- Human approval first: people sign off before any agent acts
- Privacy built in: designed to protect children's data
- A safeguard for every likely failure: nothing breaks silently
- A staged build: you decide before each next dollar is spent

If you have an agentic AI app in mind, I'd be glad to design one for you.

Design your agentic AI app: ${blueprintUrl}

Lloyd Spencer
Founder and AI App Engineer, Workforce Mentor
lloyd@workforcementor.com · workforcementor.com

${SAMPLE_BLUEPRINT_ADDRESS}
Unsubscribe from occasional updates: ${data.unsubscribeUrl}`;
  const bulletHtml = bullets.map(([label, copy], index) =>
    `<li style="margin:${index === bullets.length - 1 ? "0" : "0 0 8px"};"><strong>${escapeHtml(label)}</strong> ${escapeHtml(copy)}</li>`
  ).join("");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body style="margin:0;padding:0;background:#ffffff;color:#0B1120;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:16px;line-height:1.5;">
    <div style="display:none;visibility:hidden;opacity:0;color:transparent;height:0;width:0;max-height:0;max-width:0;overflow:hidden;mso-hide:all;">Your 13-page sample blueprint is attached.</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0;background:#ffffff;">
      <tr><td align="center" style="padding:0 12px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;margin:0 auto;background:#ffffff;color:#0B1120;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:16px;line-height:1.5;">
          <tr><td style="background:#4C7FF0;color:#ffffff;padding:10px 24px;font-size:15px;font-weight:700;">Workforce Mentor</td></tr>
          <tr><td style="padding:24px;">
            <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
            <p style="margin:0 0 16px;">Your sample Workforce Mentor Blueprint for an AI Tutoring Planner is attached.</p>
            <p style="margin:0 0 8px;">It shows how I turn a rough app idea into a buildable plan:</p>
            <ul style="margin:0 0 16px;padding-left:22px;">${bulletHtml}</ul>
            <p style="margin:0 0 16px;">If you have an agentic AI app in mind, I'd be glad to design one for you.</p>
            <p style="margin:0 0 6px;"><a href="${blueprintUrl}" style="display:inline-block;background:#4C7FF0;color:#ffffff;padding:13px 20px;border-radius:8px;text-decoration:none;font-weight:700;">Design Your Agentic AI App</a></p>
            <p style="margin:0 0 16px;color:#64748b;font-size:13px;line-height:1.5;">${blueprintUrl}</p>
            <p style="margin:0;">Lloyd Spencer<br>Founder and AI App Engineer, Workforce Mentor<br><a href="mailto:lloyd@workforcementor.com" style="color:#0B1120;text-decoration:none;">lloyd@workforcementor.com</a> · workforcementor.com</p>
            <p style="margin:16px 0 0;padding-top:12px;border-top:1px solid #e5e7eb;color:#64748b;font-size:12px;line-height:1.5;">${escapeHtml(SAMPLE_BLUEPRINT_ADDRESS)}<br><a href="${escapeHtml(data.unsubscribeUrl)}" style="color:#64748b;text-decoration:underline;">Unsubscribe from occasional updates</a></p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`;
  const attachment = pdf.toString("base64").match(/.{1,76}/g)?.join("\r\n") || "";
  const altBoundary = `${boundary}-alt`;
  const raw = encodeRawMessage([
    'From: "Lloyd Spencer" <lloyd@workforcementor.com>',
    'Reply-To: "Lloyd Spencer" <lloyd@workforcementor.com>',
    `To: ${data.email}`,
    `Subject: ${encodeSubject("Your AI Tutoring Planner sample blueprint")}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    "",
    `--${altBoundary}`,
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(text, "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") || "",
    `--${altBoundary}`,
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(html, "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") || "",
    `--${altBoundary}--`,
    `--${boundary}`,
    `Content-Type: application/pdf; name="${SAMPLE_BLUEPRINT_FILENAME}"`,
    "Content-Transfer-Encoding: base64",
    `Content-Disposition: attachment; filename="${SAMPLE_BLUEPRINT_FILENAME}"`,
    "",
    attachment,
    `--${boundary}--`,
    "",
  ]);
  const gmail = await getUncachableGmailClient();
  const sent = await gmail.users.messages.send({ userId: "me", requestBody: { raw } });
  if (!sent.data.id) throw new Error("Gmail did not return a message ID.");
  return sent.data.id;
}

export async function sendSampleBlueprintNotification(data: {
  email: string; firstName: string; consent: boolean; source: string; status: string;
}) {
  const body = `A sample blueprint was requested.

Email: ${data.email}
First name: ${data.firstName || "Not provided"}
Updates consent: ${data.consent ? "Yes" : "No"}
Source: ${data.source}
Delivery status: ${data.status}`;
  const gmail = await getUncachableGmailClient();
  const sent = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodeRawMessage([
        'From: "Lloyd Spencer" <lloyd@workforcementor.com>',
        `To: ${BLUEPRINT_REVIEWER_EMAIL}`,
        `Subject: ${encodeSubject("New AI Tutoring Planner sample request")}`,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=utf-8",
        "",
        body,
      ]),
    },
  });
  return sent.data.id || null;
}

export async function sendBlueprintVisitorEmail(data: {
  name: string;
  email: string;
  metadata: {
    one_sentence?: string;
    highlights?: Array<{ title: string; description: string }>;
    timeline?: string;
    cost_range?: string;
  };
  hostedUrl: string;
  signupUrl: string;
}) {
  const firstName = data.name.trim().split(/\s+/)[0] || "there";
  const summary = data.metadata.one_sentence || "Your custom agentic AI app blueprint is ready to review.";
  const highlights = (data.metadata.highlights || []).slice(0, 4);
  const highlightsHtml = highlights.length
    ? `<ul>${highlights.map((item) => `<li style="margin:0 0 12px;"><strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.description)}</li>`).join("")}</ul>`
    : "<p>Your blueprint includes the recommended workflows, architecture, guardrails, and prototype plan.</p>";
  const timeline = data.metadata.timeline || "To be refined during a build consult";
  const costRange = data.metadata.cost_range || "To be scoped";
  const html = `<!doctype html><html><body style="margin:0;background:#f3f6fb;font-family:Arial,sans-serif;color:#172033;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 12px;background:#f3f6fb;"><tr><td align="center">
    <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden;">
      <tr><td style="background:#0B1120;padding:28px 32px;color:#fff;"><p style="margin:0 0 8px;color:#F0B93C;font-size:12px;letter-spacing:2px;">WORKFORCE MENTOR</p><h1 style="margin:0;font-size:26px;">Your Agentic AI App Blueprint</h1></td></tr>
      <tr><td style="padding:30px 32px;"><p>Hi ${escapeHtml(firstName)},</p><p>Your blueprint is ready.</p>
        <h2 style="font-size:18px;color:#0B1120;">Your Agentic AI App in One Sentence</h2><p>${escapeHtml(summary)}</p>
        <h2 style="font-size:18px;color:#0B1120;">Key Highlights</h2>${highlightsHtml}
        <table role="presentation" cellspacing="0" cellpadding="0" style="margin:20px 0;"><tr><td style="padding:12px 18px;background:#eef3ff;border-radius:8px;"><strong>Timeline:</strong> ${escapeHtml(timeline)}</td><td width="10"></td><td style="padding:12px 18px;background:#fff7e2;border-radius:8px;"><strong>Cost range:</strong> ${escapeHtml(costRange)}</td></tr></table>
        <p><a href="${escapeHtml(data.hostedUrl)}" style="color:#315FC0;">View your hosted blueprint</a></p>
        <p style="margin:28px 0;"><a href="${escapeHtml(data.signupUrl)}" style="display:inline-block;padding:14px 20px;background:#F0B93C;color:#0B1120;text-decoration:none;font-weight:bold;border-radius:8px;">Book Your 20-Min Build Session →</a></p>
        <p style="color:#64748b;font-size:13px;">Your plan is designed to support human judgment, review, and safe deployment.</p>
      </td></tr>
    </table></td></tr></table>
  </body></html>`;

  const gmail = await getUncachableGmailClient();
  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodeRawMessage([
        'From: "Lloyd Spencer" <lloyd@workforcementor.com>',
        `To: ${data.email}`,
        `Subject: ${encodeSubject("Your Agentic AI App Blueprint from Workforce Mentor")}`,
        "MIME-Version: 1.0",
        "Content-Type: text/html; charset=utf-8",
        "",
        html,
      ]),
    },
  });
}

export async function sendBlueprintNotificationEmail(data: {
  name: string;
  organization: string;
  email: string;
  markdown: string;
}) {
  const organization = data.organization.trim() || "Not provided";
  const subject = `New Agentic AI App Blueprint - ${data.name}${data.organization.trim() ? ` (${data.organization.trim()})` : ""}`;
  const body = `New Agentic AI App Blueprint

Name: ${data.name}
Organization: ${organization}
Email: ${data.email}

Full blueprint:
${data.markdown}`;
  const gmail = await getUncachableGmailClient();
  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodeRawMessage([
        'From: "Lloyd Spencer" <lloyd@workforcementor.com>',
        `To: ${BLUEPRINT_REVIEWER_EMAIL}`,
        `Subject: ${encodeSubject(subject)}`,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=utf-8",
        "",
        body,
      ]),
    },
  });
}

export async function sendBlueprintOtpEmail(email: string, code: string) {
  const html = `<p>Your Workforce Mentor review sign-in code is <strong>${escapeHtml(code)}</strong>.</p><p>It expires in 10 minutes and can be used once.</p>`;
  const gmail = await getUncachableGmailClient();
  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodeRawMessage([
        'From: "Lloyd Spencer" <lloyd@workforcementor.com>',
        `To: ${email}`,
        `Subject: ${encodeSubject("Your Workforce Mentor review sign-in code")}`,
        "MIME-Version: 1.0",
        "Content-Type: text/html; charset=utf-8",
        "",
        html,
      ]),
    },
  });
}

export async function sendBlueprintReviewNoticeEmail(data: {
  name: string; organization: string; email: string; industry: string; constraints: string;
  workflow: string; markdown: string; reviewUrl: string;
}) {
  const body = `Blueprint awaiting review

Name: ${data.name}
Organization: ${data.organization || "Not provided"}
Email: ${data.email}
Industry: ${data.industry || "Not specified"}
Constraints: ${data.constraints || "Not specified"}

Original workflow:
${data.workflow}

Generated blueprint:
${data.markdown}

Review: ${data.reviewUrl}`;
  const gmail = await getUncachableGmailClient();
  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodeRawMessage([
        '"Lloyd Spencer" <lloyd@workforcementor.com>',
        "To: lloyd@workforcementor.com",
        `Subject: ${encodeSubject(`Blueprint awaiting review - ${data.name}${data.organization ? ` (${data.organization})` : ""}`)}`,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=utf-8",
        "",
        body,
      ]),
    },
  });
}

// Gmail integration for Workforce Mentor contact notifications
import { google } from 'googleapis';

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
  
  const emailContent = `ProMentra
AI-Powered Workforce Training & Mentoring

Hi ${firstName},

Thank you for your early access request. We're excited to have you involved and appreciate your interest in helping shape ProMentra into a platform that genuinely supports educators and learners.

Your feedback will directly influence how we design, refine, and prioritize features as we move forward.

We'll be in touch soon with next steps and updates on our progress.

Best regards,
The ProMentra Team`;

  const message = [
    'From: admin@workforcementor.com',
    `To: ${data.name} <${data.email}>`,
    'Subject: Thank You for Your Early Access Request - ProMentra',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    '',
    emailContent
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

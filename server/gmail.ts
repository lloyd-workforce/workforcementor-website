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

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  address?: string | null;
  message: string;
}, clientIp: string) {
  const gmail = await getUncachableGmailClient();
  
  // Get location from IP address
  const location = await getLocationFromIp(clientIp);
  
  const emailContent = `New Request Information Submission

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Company: ${data.company || 'Not provided'}
Address: ${data.address || 'Not provided'}

Message:
${data.message}

---
Sender Information:
IP Address: ${clientIp}
Location: ${location}

This notification was sent from the Workforce Mentor website contact form.`;

  const message = [
    'To: lloyd@workforcementor.com',
    'Subject: New Investor Inquiry - Workforce Mentor',
    'Content-Type: text/plain; charset=utf-8',
    '',
    emailContent
  ].join('\n');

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

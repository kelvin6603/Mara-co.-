import { getAccessToken } from './firebase';

export async function sendEmail(params: { to: string, subject: string, body: string }) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Gmail.");

  const emailLines = [
    `To: ${params.to}`,
    'Content-Type: text/html; charset=utf-8',
    'MIME-Version: 1.0',
    `Subject: ${params.subject}`,
    '',
    params.body,
  ];

  const email = emailLines.join('\r\n');
  const base64EncodedEmail = btoa(unescape(encodeURIComponent(email))).replace(/\+/g, '-').replace(/\//g, '_');

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw: base64EncodedEmail }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Gmail API Error: ${errorData.error.message}`);
  }

  return await response.json();
}

import { Resend } from 'resend';

let resend: Resend | null = null;

function getClient(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY);
  return resend;
}

export async function sendContactNotification(data: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const client = getClient();
  const to = process.env.NOTIFICATION_EMAIL;

  if (!client || !to) {
    console.warn('[email] Not configured — skipping notification. Set RESEND_API_KEY and NOTIFICATION_EMAIL.');
    return;
  }

  await client.emails.send({
    from: process.env.EMAIL_FROM ?? 'Bambu Export <noreply@bambuexport.com.tr>',
    to,
    subject: `New Inquiry: ${data.subject}`,
    text: [
      'New contact inquiry received via bambuexport.com.tr',
      '',
      `Name:    ${data.fullName}`,
      `Email:   ${data.email}`,
      `Subject: ${data.subject}`,
      '',
      'Message:',
      data.message,
    ].join('\n'),
  });
}

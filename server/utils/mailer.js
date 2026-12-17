import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';

const DEFAULT_RECIPIENTS = [
  'info@medglobehcs.com',
  'hr@medglobehcs.com',
  'jordanmedk@gmail.com',
];

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.hostinger.com';
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendEnquiryNotification(enquiry, file) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('[MedGlobe Mailer] SMTP_USER or SMTP_PASS is not configured; skipping email.');
    return { sent: false, reason: 'missing_credentials' };
  }

  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
  const recipients = (process.env.ENQUIRY_RECIPIENTS || DEFAULT_RECIPIENTS.join(','))
    .split(',')
    .map((addr) => addr.trim())
    .filter(Boolean);

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const subjectLine = enquiry.subject
    ? `New MedGlobe Enquiry: ${enquiry.subject} (${enquiry.fullName})`
    : `New MedGlobe Enquiry from ${enquiry.fullName}`;

  const textBody = [
    'New Consultation / Enquiry Received on MedGlobe',
    '----------------------------------------------',
    `Full Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'Not provided'}`,
    `Subject: ${enquiry.subject || 'Not provided'}`,
    `Submitted At: ${submittedAt} IST`,
    '',
    'Requirements:',
    enquiry.requirements || 'No details provided.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #1c2024; max-width: 640px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #05164d; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New MedGlobe Consultation Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1;">Submitted on ${escapeHtml(submittedAt)} IST</p>
      </div>
      <div style="padding: 20px 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #4b5563; width: 140px;">Full Name</td>
            <td style="padding: 8px 0;">${escapeHtml(enquiry.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #4b5563;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #4b5563;">Phone</td>
            <td style="padding: 8px 0;">${escapeHtml(enquiry.phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #4b5563;">Subject</td>
            <td style="padding: 8px 0;">${escapeHtml(enquiry.subject || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 700; color: #4b5563; vertical-align: top;">Requirements</td>
            <td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(enquiry.requirements || 'No details provided.')}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const attachments = [];
  if (file && file.path && fs.existsSync(file.path)) {
    attachments.push({
      filename: file.originalname || path.basename(file.path),
      path: file.path,
    });
  }

  await transporter.sendMail({
    from: `"MedGlobe Website" <${fromEmail}>`,
    to: recipients.join(', '),
    replyTo: enquiry.email,
    subject: subjectLine,
    text: textBody,
    html: htmlBody,
    attachments,
  });

  return { sent: true, recipients };
}

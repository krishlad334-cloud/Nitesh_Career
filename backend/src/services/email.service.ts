import nodemailer from 'nodemailer';
import { env } from '../config/env';
import { Profile } from '../models/Profile';

interface ContactLeadPayload {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  enquiryType: string;
  message: string;
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getRecipientEmail = async (): Promise<string> => {
  if (env.LEAD_NOTIFICATION_EMAIL) {
    return env.LEAD_NOTIFICATION_EMAIL;
  }
  const profile = await Profile.findOne().select('email').lean();
  return profile?.email || 'acneo51@gmail.com';
};

const createTransporter = () => {
  if (!env.SMTP_USER || !env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port: env.SMTP_PORT || 587,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });
};

export const sendContactLeadNotification = async (
  lead: ContactLeadPayload
): Promise<{ sent: boolean; reason?: string }> => {
  try {
    const transporter = createTransporter();
    if (!transporter) {
      return { sent: false, reason: 'SMTP_USER or SMTP_PASS not configured' };
    }

    const recipient = await getRecipientEmail();
    const digits = (lead.phone || '').replace(/\D/g, '');
    const waReplyLink = digits
      ? `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`
      : '';

    const textLines = [
      `New Website Enquiry from ${lead.fullName}`,
      `Enquiry Type: ${lead.enquiryType}`,
      `Subject: ${lead.subject}`,
      `Name: ${lead.fullName}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || 'Not provided'}`,
      '',
      'Message:',
      lead.message,
    ];

    const html = `
      <div style="font-family: Arial, sans-serif; color: #0B192C; max-width: 600px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0B192C; color: #FFFFFF; padding: 20px 24px;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #C9A45C;">New Website Lead</p>
          <h2 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(lead.subject)}</h2>
        </div>
        <div style="padding: 24px; background: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #64748B; width: 120px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(lead.fullName)}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748B;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #64748B;">Phone</td><td style="padding: 6px 0;">${escapeHtml(lead.phone || 'Not provided')}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748B;">Category</td><td style="padding: 6px 0;">${escapeHtml(lead.enquiryType)}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 16px; background: #F8FAFC; border-left: 4px solid #B8924A; border-radius: 6px; white-space: pre-line; font-size: 14px; line-height: 1.6;">
            ${escapeHtml(lead.message)}
          </div>
          ${
            waReplyLink
              ? `<p style="margin-top: 20px;"><a href="${waReplyLink}" style="display: inline-block; background: #16A34A; color: #FFFFFF; padding: 10px 16px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 13px;">Reply on WhatsApp</a></p>`
              : ''
          }
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Nitesh Malviya Website" <${env.SMTP_USER}>`,
      to: recipient,
      replyTo: lead.email,
      subject: `[Website Lead] ${lead.subject} — ${lead.fullName}`,
      text: textLines.join('\n'),
      html,
    });

    return { sent: true };
  } catch (err) {
    console.warn('⚠️ Failed to send lead notification email:', (err as Error).message);
    return { sent: false, reason: (err as Error).message };
  }
};

export const sendNewsletterLeadNotification = async (subscriberEmail: string): Promise<void> => {
  try {
    const transporter = createTransporter();
    if (!transporter) return;

    const recipient = await getRecipientEmail();
    await transporter.sendMail({
      from: `"Nitesh Malviya Website" <${env.SMTP_USER}>`,
      to: recipient,
      subject: `[Newsletter Lead] New subscriber: ${subscriberEmail}`,
      text: `New newsletter subscriber on your website:\n\nEmail: ${subscriberEmail}\nSubscribed at: ${new Date().toISOString()}`,
    });
  } catch (err) {
    console.warn('⚠️ Failed to send newsletter lead email:', (err as Error).message);
  }
};

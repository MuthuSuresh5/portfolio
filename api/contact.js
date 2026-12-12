/**
 * Vercel serverless function: POST /api/contact
 * Delivers contact-form messages to your inbox over SMTP (nodemailer).
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables, or .env locally):
 *   SMTP_HOST         – e.g. smtp.gmail.com
 *   SMTP_PORT         – 465 (SSL) or 587 (STARTTLS)
 *   SMTP_USER         – the mailbox that sends, e.g. nmuthusuresh2024@gmail.com
 *   SMTP_PASS         – for Gmail, a 16-character App Password (not your normal password)
 *   CONTACT_TO_EMAIL  – inbox that receives messages (defaults to SMTP_USER)
 */
import nodemailer from 'nodemailer';
import { validateContact } from '../src/utils/validate.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

let transporter;
function getTransporter() {
  if (transporter) return transporter;
  const SMTP_HOST = (process.env.SMTP_HOST || '').trim();
  const SMTP_PORT = (process.env.SMTP_PORT || '').trim();
  const SMTP_USER = (process.env.SMTP_USER || '').trim();
  // Gmail shows App Passwords as "abcd efgh ijkl mnop"; strip spaces/line breaks from copy-paste.
  const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT) || 465;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {};
  const { name = '', email = '', subject = '', message = '', website = '' } = body;

  // Honeypot filled → silently accept, send nothing.
  if (website) return res.status(200).json({ ok: true });

  const errors = validateContact({ name, email, subject, message });
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Invalid input', errors });

  const t = getTransporter();
  if (!t) {
    console.error('Contact form: SMTP_HOST / SMTP_USER / SMTP_PASS not configured');
    return res.status(500).json({ error: 'Email service not configured' });
  }

  const to = (process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || '').trim();
  try {
    await t.sendMail({
      from: `"Portfolio Contact" <${(process.env.SMTP_USER || '').trim()}>`,
      to,
      replyTo: `"${oneLine(name).replace(/"/g, '')}" <${oneLine(email)}>`,
      subject: `[Portfolio] ${oneLine(subject)}`.slice(0, 180),
      text: `From: ${oneLine(name)} <${oneLine(email)}>\nSubject: ${oneLine(subject)}\n\n${message.trim()}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
        <p><strong>From:</strong> ${escape(oneLine(name))} &lt;${escape(oneLine(email))}&gt;</p>
        <p><strong>Subject:</strong> ${escape(oneLine(subject))}</p>
        <hr/><p style="white-space:pre-wrap">${escape(message.trim())}</p>
        <p style="color:#888;font-size:12px">Sent from your portfolio contact form. Reply to this email to answer directly.</p>
      </div>`,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact form SMTP error:', err && err.message);
    return res.status(502).json({ error: 'Failed to send' });
  }
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}

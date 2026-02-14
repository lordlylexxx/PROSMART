const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const smtpUrl = process.env.SMTP_URL || process.env.SMTP_TRANSPORT || process.env.SMTP || '';
  if (!smtpUrl) {
    console.warn('Mailer: no SMTP configuration found (SMTP_URL/SMTP_TRANSPORT/SMTP). Emails will be skipped.');
    return null;
  }

  try {
    transporter = nodemailer.createTransport(smtpUrl);
    return transporter;
  } catch (err) {
    console.warn('Mailer: failed to create transporter:', err.message || err);
    return null;
  }
}

async function sendMail(options = {}) {
  const t = getTransporter();
  if (!t) {
    // Log intended email instead of throwing
    console.info('Mailer: skipping send, would have sent:', options);
    return null;
  }

  try {
    const info = await t.sendMail(options);
    return info;
  } catch (err) {
    console.warn('Mailer: sendMail error:', err.message || err);
    return null;
  }
}

module.exports = { getTransporter, sendMail };

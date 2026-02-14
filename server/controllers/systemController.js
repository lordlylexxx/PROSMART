const mailer = require('../utils/mailer');

// @desc    Send a test email (admin)
// @route   POST /api/system/send-test-email
// @access  Admin only
exports.sendTestEmail = async (req, res) => {
  try {
    const { to, subject, text } = req.body;
    if (!to) return res.status(400).json({ success: false, message: 'Recipient (to) is required' });

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'no-reply@prosmart.local',
      to,
      subject: subject || 'ProSmart Test Email',
      text: text || 'This is a test email from ProSmart system.'
    };

    const info = await mailer.sendMail(mailOptions);
    res.json({ success: true, info: info || null });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

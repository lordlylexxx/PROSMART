const express = require('express');
const router = express.Router();
const { sendTestEmail } = require('../controllers/systemController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/send-test-email', protect, adminOnly, sendTestEmail);

module.exports = router;

const { sendMail } = require('./mailer');
const winston = require('winston');

// Simple file logger for mail queue
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'mail-queue.log' })
  ]
});

const queue = [];
let processing = false;

function enqueue(mailOptions, meta = {}) {
  queue.push({ mailOptions, meta, attempts: 0, enqueuedAt: new Date() });
  processQueue();
}

async function processQueue() {
  if (processing) return;
  processing = true;

  while (queue.length > 0) {
    const item = queue.shift();
    try {
      item.attempts++;
      logger.info({ event: 'send_attempt', attempts: item.attempts, meta: item.meta, to: item.mailOptions.to });
      const info = await sendMail(item.mailOptions);
      logger.info({ event: 'send_success', info, meta: item.meta, to: item.mailOptions.to });
    } catch (err) {
      logger.warn({ event: 'send_failed', error: err.message || err, attempts: item.attempts, meta: item.meta });
      if (item.attempts < 3) {
        // exponential backoff requeue
        const delay = 1000 * Math.pow(2, item.attempts);
        await new Promise(r => setTimeout(r, delay));
        queue.push(item);
      } else {
        logger.error({ event: 'send_giveup', meta: item.meta, to: item.mailOptions.to });
      }
    }
  }

  processing = false;
}

module.exports = { enqueue, _queue: queue, _logger: logger };

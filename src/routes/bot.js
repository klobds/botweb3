const express = require('express');
const config = require('../config');
const { buildReply } = require('../services/messageService');

const router = express.Router();

function verifySecret(req, res, next) {
  const provided = req.header('x-webhook-secret');
  if (provided !== config.bot.webhookSecret) {
    return res.status(401).json({ error: 'invalid webhook secret' });
  }
  return next();
}

router.post('/webhook', verifySecret, (req, res) => {
  const { text, user } = req.body || {};
  const reply = buildReply(text);
  res.json({
    bot: config.bot.name,
    user: user || 'anonymous',
    reply,
  });
});

module.exports = router;

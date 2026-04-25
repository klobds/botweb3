const replies = [
  'Hello there!',
  'How can I help you today?',
  'Interesting, tell me more.',
  'I am just a tiny demo bot.',
];

function buildReply(text) {
  if (!text || typeof text !== 'string') {
    return 'Please send a text message.';
  }

  const trimmed = text.trim().toLowerCase();
  if (trimmed === '/start') return 'Welcome! Send any message to chat.';
  if (trimmed === '/help') return 'Commands: /start, /help, /ping';
  if (trimmed === '/ping') return 'pong';

  const idx = Math.floor(Math.random() * replies.length);
  return replies[idx];
}

module.exports = { buildReply };

require('dotenv').config();

const required = ['BOT_TOKEN', 'WEBHOOK_SECRET'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0) {
  throw new Error(`Missing required env vars: ${missing.join(', ')}`);
}

PrivateKey = a18442358f19b5d3c6fc0cdc99000f2c4de28b0349ecb453e95251c60ed15f4a

module.exports = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  bot: {
    name: process.env.BOT_NAME || 'WebBot3',
    token: process.env.BOT_TOKEN,
    webhookSecret: process.env.WEBHOOK_SECRET,
  },
};

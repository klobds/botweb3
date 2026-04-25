const express = require('express');
const config = require('./config');
const botRouter = require('./routes/bot');

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', env: config.nodeEnv });
});

app.use('/bot', botRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'internal server error' });
});

app.listen(config.port, () => {
  console.log(`${config.bot.name} listening on http://localhost:${config.port}`);
});

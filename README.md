# webbot3

A tiny Express-based webhook bot demo. It exposes a single endpoint that
accepts JSON messages, validates a shared secret, and returns a canned
reply from a small message service.

## Project structure

```
webbot3/
├── .env.example          # Template for environment variables
├── .env                  # Local env values (gitignored)
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── index.js          # App entry point, Express setup
    ├── config.js         # Loads & validates env vars
    ├── routes/
    │   └── bot.js        # POST /bot/webhook handler
    └── services/
        └── messageService.js  # Reply generation logic
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the env template and adjust values:

   ```bash
   cp .env.example .env
   ```

3. Start the server:

   ```bash
   npm start
   ```

   Or run with auto-reload in dev:

   ```bash
   npm run dev
   ```

## Endpoints

- `GET /health` — liveness check.
- `POST /bot/webhook` — main bot endpoint. Requires header
  `x-webhook-secret: <WEBHOOK_SECRET>` and a JSON body like
  `{ "user": "alice", "text": "/ping" }`.

### Example request

```bash
curl -X POST http://localhost:3000/bot/webhook \
  -H "Content-Type: application/json" \
  -H "x-webhook-secret: local-dev-secret-change-me" \
  -d '{"user":"alice","text":"/ping"}'
```

## Environment variables

| Name             | Description                              |
| ---------------- | ---------------------------------------- |
| `PORT`           | HTTP port to listen on (default `3000`). |
| `NODE_ENV`       | `development` or `production`.           |
| `BOT_NAME`       | Display name used in responses.          |
| `BOT_TOKEN`      | Token for an upstream bot platform.      |
| `WEBHOOK_SECRET` | Shared secret required on every webhook. |

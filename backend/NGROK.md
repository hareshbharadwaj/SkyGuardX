# Optional remote dashboard access with ngrok

The backend can serve the built React dashboard and API from one port. This is useful for a controlled remote demo.

## Prerequisites

- Node.js 18+ and npm
- ngrok CLI installed and authenticated
- ESP32 reachable by the computer running the backend

Keep the laptop and ESP32 on a network where the backend can reach the ESP32. The tunnel exposes the dashboard and API to the internet, so use it only for controlled demos.

## Start the unified local app

```bash
cd backend
npm install
npm run start:app
```

The frontend is built first, then Express serves the dashboard and API on port 5000 by default.

## Start an ngrok tunnel

Add your ngrok token to the local `backend/.env` file (never commit it):

```env
NGROK_AUTHTOKEN=your_ngrok_token
```

Then run:

```bash
cd backend
npm run ngrok
```

The script tries the optional Node ngrok package if installed, then falls back to the ngrok CLI. If neither is available, install the ngrok CLI and authenticate it.

## Environment

- `ESP32_URL`: reachable ESP32 telemetry endpoint.
- `PORT`: optional unified app port (defaults to 5000 in the launcher).
- `POLL_MS`: ESP32 polling interval.
- `NGROK_AUTHTOKEN`: optional ngrok token.

Do not use a public tunnel for an unattended or production safety system.

# SkyGuardX — Smart Helmet Safety System

SkyGuardX is an ESP32-based helmet monitoring prototype with a web dashboard, server-side crash/alert processing, and optional Twilio notifications. The backend reads telemetry from the ESP32, maintains alert and countdown state, and exposes live status through an Express API.

> **Project status:** Prototype. Validate sensor thresholds, network reliability, and notification delivery in controlled tests before relying on it for real-world safety.

## Architecture

- **Firmware:** ESP32 sketch in `firmware/helmet_crash_detector/`.
- **Backend:** Node.js + Express. Polls the ESP32 endpoint, processes alert state, and exposes status/live/alert APIs.
- **Frontend:** React + Vite dashboard in `frontend/`.
- **Notifications:** Optional Twilio WhatsApp/voice configuration.
- **Remote demo:** Optional single-port dashboard serving and ngrok tunnel scripts.

## Features represented in this repository

- ESP32 telemetry polling and connection status.
- Helmet-worn state stabilization to reduce brief touch-sensor flicker.
- Server-side alert and countdown tracking.
- Live dashboard data and alert history endpoints.
- Optional test notification endpoint.
- Local development with separate frontend/backend processes, or a unified dashboard/API port.

## Technology stack

| Layer | Technologies |
|---|---|
| Embedded | ESP32, Arduino/C++ |
| Backend | Node.js, Express |
| Frontend | React, Vite, JavaScript |
| Notifications | Twilio (optional) |
| Remote testing | ngrok CLI (optional) |

## Repository structure

```text
backend/
  scripts/                 # Unified app and ngrok launch helpers
  server.js                # API, telemetry polling and dashboard serving
  alert*.js                # Alert and countdown state handling
  notify.js                # Optional Twilio notifications
firmware/
  helmet_crash_detector/   # ESP32 firmware
frontend/
  src/                     # React dashboard
```

## Run locally

Requirements: Node.js 18+ and npm. The ESP32 must be reachable from the computer running the backend.

1. Clone the repository and create the local environment file:

   ```bash
   cp backend/.env.example backend/.env
   ```

2. Edit `backend/.env` and set `ESP32_URL` to the ESP32 telemetry endpoint. Add Twilio values only if notification testing is required.

3. Start the backend:

   ```bash
   cd backend
   npm install
   npm start
   ```

4. In a second terminal, start the dashboard:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open the local Vite URL printed in the frontend terminal. Configure the frontend API URL if your local setup requires it.

### One-port dashboard mode

To build the React dashboard and serve it from the Express backend:

```bash
cd backend
npm install
npm run start:app
```

The unified app defaults to `http://localhost:5000`. Override the port with `PORT` if needed.

### Optional remote demo with ngrok

Install and authenticate the ngrok CLI, then set `NGROK_AUTHTOKEN` in your local `backend/.env` if your ngrok account requires it.

```bash
cd backend
npm run ngrok
```

Keep the laptop and ESP32 on a network path where the backend can reach the ESP32. A tunnel exposes the dashboard/API externally; do not expose a real device or notification endpoint without reviewing access controls.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/status` | Backend and transmitter status |
| GET | `/api/live` | Latest telemetry and countdown state |
| GET | `/api/alerts` | Alert history and notification log |
| POST | `/api/test-notify` | Send a test notification when Twilio is configured |

## Configuration

| Variable | Purpose |
|---|---|
| `ESP32_URL` | ESP32 telemetry endpoint |
| `PORT` | Backend port (default: 3001; unified mode defaults to 5000) |
| `POLL_MS` | ESP32 polling interval in milliseconds |
| `FRONTEND_URL` | Optional allowed frontend origin |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | Twilio credentials |
| `TWILIO_FROM`, `ALERT_PHONE` | WhatsApp sender and recipient |
| `TWILIO_CALL_FROM`, `EMERGENCY_CALL_TO` | Optional voice-call sender and recipient |
| `NGROK_AUTHTOKEN` | Optional ngrok authentication token |

**Security:** Never commit `backend/.env`, access tokens, phone numbers belonging to others, or production credentials. Use the example file with placeholders and rotate any credential that has been exposed.

## Testing notes

Test the ESP32 connection, sensor readings, alert thresholds, countdown behavior, and Twilio delivery independently. The presence of an API endpoint does not by itself establish that the complete hardware workflow has been validated.

## License

Add a license before accepting external contributions. Until then, all rights are reserved by default.

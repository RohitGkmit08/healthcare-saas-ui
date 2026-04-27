# Healthcare SaaS UI

Frontend assignment project built with React (JavaScript), Context API, Firebase Authentication, and CSS modules/files.

## Features

- Login flow with Firebase Authentication
- Protected routing with session persistence
- Pages: Login, Home (Dashboard), Analytics, Patient Details
- Patient details in both grid and list views with toggle
- Service worker registration and local notification trigger
- Context API based global state for auth and patient data

## Tech Stack

- React + Vite
- JavaScript (no TypeScript)
- Context API
- Firebase Authentication
- Plain CSS (no Tailwind)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file from `.env.example` and add Firebase config values.

3. Run development server:

```bash
npm run dev
```

## Notification Use Case

On the Home/Dashboard page, click **Trigger Local Notification** to send a sample operational reminder.

## Build

```bash
npm run build
```

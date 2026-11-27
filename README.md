# Tirth FX — Render Free Hosting Deployment Guide

This application uses a **React + Vite + Tailwind CSS** frontend served by a **Node.js + Express** backend (`server.ts`). It is configured to run on Render's **Free Web Service** tier without Google Cloud Run, Firebase App Hosting, or Google Cloud billing.

## Architecture Overview

- **Frontend**: React 19 + TypeScript + Vite (`src/`) built into `dist/`
- **Backend**: Express (`server.ts`) bundled into `dist/server.js`, listening on `process.env.PORT` and host `0.0.0.0`
- **API Endpoints**:
  - `GET /api/health` — Render health check endpoint
  - `POST /api/callback` — Server-side callback request validation endpoint
- **Gemini AI Usage**: Currently, no Gemini API calls are active in the application. The `@google/genai` package is installed in `package.json` for optional future server-side routes in `server.ts`. Never place `GEMINI_API_KEY` in frontend code or `VITE_*` variables.

---

## Exact Render Web Service Configuration

1. Push this repository to GitHub (ensure `.env` is **not** committed — `.gitignore` already excludes `.env*` while keeping `.env.example`).
2. Log in to [Render](https://render.com) and click **New + → Web Service**.
3. Connect your GitHub repository and select the **Free** instance type.
4. Enter the exact settings below:

| Setting | Value |
| --- | --- |
| **Environment / Runtime** | `Node` |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/health` |

---

## Environment Variables on Render

Add these in your Render service **Environment** tab:

| Key | Value | Required | Notes |
| --- | --- | --- | --- |
| `NODE_ENV` | `production` | Recommended | Ensures Express serves the built `dist/` frontend instead of Vite dev middleware (also set in `npm start`). |
| `APP_URL` | `https://<your-service-name>.onrender.com` | Optional | Your Render service URL after first deploy. |
| `GEMINI_API_KEY` | Your Gemini API key from Google AI Studio | Optional | Not currently called by the app; only needed if you later add server-side Gemini routes in `server.ts`. |

> **Do NOT set `PORT` manually on Render** unless required—Render automatically injects `process.env.PORT` at runtime, and `server.ts` binds to `process.env.PORT` (defaulting to `3000` locally) on `0.0.0.0`.

---

## Local Development & Production Verification

```bash
# 1. Install dependencies
npm install

# 2. Run local full-stack dev server (Express + Vite middleware on port 3000)
npm run dev

# 3. Type-check
npm run lint

# 4. Build production frontend + Node.js server
npm run build

# 5. Run production server locally
npm start
```

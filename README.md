# MOMENTO GROWTH

Creative Digital Marketing Agency website built with React 19, TypeScript, Tailwind CSS v4, Vite 8, and a lightweight Node.js API deployable on Vercel.

## Project Structure

```text
.
├── api/                 # Vercel Serverless Function entrypoints (/api/health, /api/contact)
├── backend/             # Local API server, shared handlers, and workspace dev runner
├── frontend/            # Vite + React + TypeScript + Tailwind CSS v4 client app
├── package.json         # Root npm workspaces and scripts
└── vercel.json          # Vercel build, security headers, and SPA rewrite config
```

## Local Development

```bash
npm install
npm run dev
```

- Frontend: `http://127.0.0.1:5173/`
- Backend API: `http://127.0.0.1:3001/` (`/api` proxied from Vite)

## Build & Typecheck

```bash
npm run typecheck
npm run build
```

## Deploying to Vercel

1. Import the repository into Vercel (Framework Preset: **Vite**).
2. `vercel.json` builds `frontend/` into `frontend/dist`, deploys `api/*.js` as Serverless Functions, and applies SPA rewrites.
3. Set `CONTACT_WEBHOOK_URL` in Vercel **Settings → Environment Variables** to forward `/api/contact` form submissions.

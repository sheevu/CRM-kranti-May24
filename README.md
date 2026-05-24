# Sudarshan AI Munshi

India-first WhatsApp CRM + Accounting Assistant for MSMEs.

## Workspaces

- `extension` - WhatsApp Web sidebar extension
- `backend` - Express API for AI replies, invoices, and event logging
- `frontend` - Dashboard shell for CRM visibility

## Quick start

1. Install dependencies in each workspace:

```bash
cd extension && npm install
cd ../backend && npm install
cd ../frontend && npm install
```

2. Run the backend:

```bash
cd backend
npm run dev
```

3. Run the frontend:

```bash
cd frontend
npm run dev
```

4. Build the extension:

```bash
cd extension
npm run build
```

## Environment

Copy the example files from `.env/` into real local files and fill in your keys.

## Deployment

This repo is ready to deploy with Docker:

```bash
docker compose up --build
```

That starts:

- Backend on `http://localhost:8080`
- Frontend on `http://localhost:5173`

The extension is still built separately from `extension/` and loaded as an unpacked extension in Chrome for development or packaged for distribution from `extension/dist`.

## Production notes

- The extension is Manifest V3 compatible.
- The extension injects only on `https://web.whatsapp.com/*`.
- Backend endpoints degrade gracefully if OpenAI or Supabase are not configured yet.

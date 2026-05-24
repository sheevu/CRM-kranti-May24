# Sudarshan AI Munshi Environment Setup

Keep real secrets out of git. This folder contains local environment templates for the extension, backend, and frontend.

## Suggested files

- `.env/backend.local`
- `.env/frontend.local`
- `.env/extension.local`

## How to use

1. Copy the values you receive from your providers into the matching file.
2. Keep the same variable names across local, staging, and production where possible.
3. Never commit the real secret values.

## Required services

- Supabase
- OpenAI
- WhatsApp Web is the current primary integration path
- A WhatsApp provider or engine is optional for later automation
- Backend public URL

## Notes

- Use `VITE_` variables for frontend values exposed to the browser.
- Keep sensitive server-only secrets in backend env files.
- Extension code should only receive non-secret public configuration.

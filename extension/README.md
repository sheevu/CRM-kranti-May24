# Sudarshan AI Munshi Extension

WhatsApp Web sidebar for CRM, notes, tasks, AI replies, voice capture, and quick billing.

## Setup

```bash
cd extension
npm install
```

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
```

The build output is created in `extension/dist`.

## Notes

- Manifest V3 compatible
- Injects only on `https://web.whatsapp.com/*`
- Stores sidebar preferences in extension storage
- Uses TailwindCSS and Framer Motion


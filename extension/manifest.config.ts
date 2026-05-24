import { defineManifest } from '@crxjs/vite-plugin';
import pkg from './package.json';

export default defineManifest({
  manifest_version: 3,
  name: pkg.name,
  description: 'India-first WhatsApp CRM + Accounting Assistant for MSMEs.',
  version: pkg.version,
  permissions: ['storage'],
  host_permissions: ['https://web.whatsapp.com/*'],
  content_scripts: [
    {
      matches: ['https://web.whatsapp.com/*'],
      js: ['src/content/index.tsx'],
      run_at: 'document_idle',
    },
  ],
  action: {
    default_title: 'Sudarshan AI Munshi',
  },
});

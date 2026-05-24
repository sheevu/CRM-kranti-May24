import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './env.js';
import { healthRouter } from './routes/health.js';
import { sidebarRouter } from './routes/sidebar.js';

const app = express();

const allowedOrigins = new Set([
  env.FRONTEND_URL,
  env.EXTENSION_URL,
  'http://localhost:5173',
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin)) return callback(null, true);
      if (origin.startsWith('chrome-extension://')) return callback(null, true);
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    name: env.COMPANY_NAME,
    integrationMode: env.WHATSAPP_INTEGRATION_MODE,
  });
});

app.use('/health', healthRouter);
app.use('/api/sidebar', sidebarRouter);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' });
});

app.listen(env.PORT, () => {
  console.log(`Sudarshan backend listening on http://localhost:${env.PORT}`);
});

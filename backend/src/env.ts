import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(8080),
  FRONTEND_URL: z.string().url().optional(),
  EXTENSION_URL: z.string().optional(),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default('gpt-4.1-mini'),
  WHATSAPP_INTEGRATION_MODE: z.string().default('web-only'),
  WHATSAPP_API_BASE_URL: z.string().optional(),
  WHATSAPP_API_TOKEN: z.string().optional(),
  WHATSAPP_INSTANCE_ID: z.string().optional(),
  COMPANY_NAME: z.string().default('Sudarshan AI Munshi'),
  COMPANY_PHONE: z.string().optional(),
  COMPANY_EMAIL: z.string().optional(),
  GSTIN: z.string().optional(),
});

export const env = envSchema.parse({
  ...process.env,
  WHATSAPP_INTEGRATION_MODE: process.env.WHATSAPP_INTEGRATION_MODE ?? process.env.WHATSAPP_PROVIDER ?? 'web-only',
});

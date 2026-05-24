import { Router } from 'express';
import { z } from 'zod';
import { createQuickInvoiceDraft } from '../services/invoices.js';
import { generateReplySuggestions } from '../services/replySuggestions.js';
import { recordSidebarEvent } from '../services/events.js';

export const sidebarRouter = Router();

const customerSchema = z.object({
  name: z.string().min(1),
  company: z.string().optional(),
  phone: z.string().optional(),
  city: z.string().optional(),
  language: z.string().optional(),
  stage: z.string().optional(),
  outstandingAmount: z.number().nonnegative().optional(),
  dueLabel: z.string().optional(),
});

sidebarRouter.post('/reply-suggestions', async (req, res) => {
  const parsed = customerSchema.safeParse(req.body?.customer ?? req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: 'Invalid customer payload' });
  }

  const suggestions = await generateReplySuggestions(parsed.data);
  res.json({ ok: true, suggestions });
});

sidebarRouter.post('/quick-invoice', (req, res) => {
  const parsed = customerSchema.safeParse(req.body?.customer ?? req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: 'Invalid customer payload' });
  }

  const draft = createQuickInvoiceDraft(parsed.data);
  res.json({ ok: true, draft });
});

sidebarRouter.post('/events', async (req, res) => {
  const schema = z.object({
    type: z.enum([
      'sudarshan:quick-invoice',
      'sudarshan:voice-input',
      'sudarshan:reply-used',
      'sudarshan:note-added',
      'sudarshan:task-added',
    ]),
    detail: z.unknown().optional(),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: 'Invalid event payload' });
  }

  const result = await recordSidebarEvent(parsed.data.type, parsed.data.detail);
  res.json({ ok: true, result });
});


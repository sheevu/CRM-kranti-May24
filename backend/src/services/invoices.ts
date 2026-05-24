import type { CustomerContext, QuickInvoiceDraft } from '../types.js';
import { createId } from '../lib/ids.js';

export function createQuickInvoiceDraft(customer: CustomerContext): QuickInvoiceDraft {
  const amount = Math.max(999, customer.outstandingAmount ?? 0);
  const dueDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

  return {
    invoiceNumber: `INV-${createId('draft').slice(-6).toUpperCase()}`,
    customerName: customer.name,
    amount,
    currency: 'INR',
    dueDate: dueDate.toISOString().slice(0, 10),
    status: 'draft',
  };
}


export interface CustomerContext {
  name: string;
  company?: string;
  phone?: string;
  city?: string;
  language?: string;
  stage?: string;
  outstandingAmount?: number;
  dueLabel?: string;
}

export interface ReplySuggestion {
  id: string;
  title: string;
  tone: 'Friendly' | 'Formal' | 'Sales';
  message: string;
}

export interface QuickInvoiceDraft {
  invoiceNumber: string;
  customerName: string;
  amount: number;
  currency: 'INR';
  dueDate: string;
  status: 'draft';
}


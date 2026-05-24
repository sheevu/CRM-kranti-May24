import { initialSidebarData } from './data';
import type { CustomerProfile, ReplySuggestion } from './types';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

type ApiReplySuggestionsResponse = {
  ok: boolean;
  suggestions?: ReplySuggestion[];
};

type ApiQuickInvoiceResponse = {
  ok: boolean;
  draft?: {
    invoiceNumber: string;
    customerName: string;
    amount: number;
    currency: 'INR';
    dueDate: string;
    status: 'draft';
  };
};

type ApiEventResponse = {
  ok: boolean;
};

async function postJson<TResponse>(path: string, body: unknown): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as TResponse;
}

export async function fetchReplySuggestions(customer: CustomerProfile): Promise<ReplySuggestion[]> {
  try {
    const response = await postJson<ApiReplySuggestionsResponse>('/api/sidebar/reply-suggestions', {
      customer,
    });
    if (response.ok && Array.isArray(response.suggestions) && response.suggestions.length > 0) {
      return response.suggestions;
    }
  } catch {
    // Fallback to the locally seeded suggestions if the backend is unavailable.
  }

  return initialSidebarData.suggestions;
}

export async function requestQuickInvoice(customer: CustomerProfile) {
  try {
    const response = await postJson<ApiQuickInvoiceResponse>('/api/sidebar/quick-invoice', {
      customer,
    });
    return response.draft ?? null;
  } catch {
    return null;
  }
}

export async function postSidebarEvent(type: string, detail?: unknown) {
  try {
    await postJson<ApiEventResponse>('/api/sidebar/events', { type, detail });
  } catch {
    // Quietly ignore event delivery failures in extension environments.
  }
}


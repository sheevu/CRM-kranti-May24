import { env } from '../env.js';
import { getOpenAIClient } from '../lib/openai.js';
import type { CustomerContext, ReplySuggestion } from '../types.js';
import { createId } from '../lib/ids.js';

const fallbackSuggestions = (customer: CustomerContext): ReplySuggestion[] => [
  {
    id: createId('reply'),
    title: 'Friendly follow-up',
    tone: 'Friendly',
    message: `Hi ${customer.name}, aapka update ready hai. Agar aap chaho to main invoice share kar deta hoon.`,
  },
  {
    id: createId('reply'),
    title: 'Payment reminder',
    tone: 'Sales',
    message: `Namaste, ${customer.name}. Aapka pending amount thoda outstanding hai. Kya main aaj reminder bhej doon?`,
  },
  {
    id: createId('reply'),
    tone: 'Formal',
    title: 'Formal closure',
    message: `Hello ${customer.name}, kindly request hai ki due payment ko settle kar dijiye. Main invoice details turant bhej sakta hoon.`,
  },
];

export async function generateReplySuggestions(customer: CustomerContext): Promise<ReplySuggestion[]> {
  const client = getOpenAIClient();
  if (!client) return fallbackSuggestions(customer);

  try {
    const completion = await client.chat.completions.create({
      model: env.OPENAI_MODEL,
      temperature: 0.4,
      messages: [
        {
          role: 'system',
          content:
            'You write short WhatsApp CRM reply suggestions for Indian MSMEs. Keep responses natural, Hinglish-friendly, and concise.',
        },
        {
          role: 'user',
          content: `Create 3 reply suggestions for this customer context: ${JSON.stringify(customer)}`,
        },
      ],
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content ?? '{}';
    const parsed = JSON.parse(content) as { suggestions?: ReplySuggestion[] };
    if (Array.isArray(parsed.suggestions) && parsed.suggestions.length > 0) {
      return parsed.suggestions.map((suggestion) => ({
        id: suggestion.id || createId('reply'),
        title: suggestion.title || 'Suggested reply',
        tone: suggestion.tone || 'Friendly',
        message: suggestion.message || '',
      }));
    }
  } catch {
    // Intentionally fall back to deterministic suggestions if AI generation fails.
  }

  return fallbackSuggestions(customer);
}


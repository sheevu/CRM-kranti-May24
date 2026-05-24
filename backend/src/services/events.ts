import { getSupabaseAdmin } from '../lib/supabase.js';
import { env } from '../env.js';

export type SidebarEventType =
  | 'sudarshan:quick-invoice'
  | 'sudarshan:voice-input'
  | 'sudarshan:reply-used'
  | 'sudarshan:note-added'
  | 'sudarshan:task-added';

export async function recordSidebarEvent(type: SidebarEventType, detail: unknown) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      stored: false,
      source: 'local-fallback',
      type,
      detail,
    };
  }

  const { error } = await supabase.from('sidebar_events').insert({
    event_type: type,
    payload: detail,
    company_name: env.COMPANY_NAME,
  });

  if (error) {
    return {
      stored: false,
      source: 'supabase-error',
      error: error.message,
      type,
    };
  }

  return {
    stored: true,
    source: 'supabase',
    type,
  };
}


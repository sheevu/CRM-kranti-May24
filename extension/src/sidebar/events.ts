export type SidebarEventName =
  | 'sudarshan:quick-invoice'
  | 'sudarshan:voice-input'
  | 'sudarshan:reply-used'
  | 'sudarshan:note-added'
  | 'sudarshan:task-added';

export function emitSidebarEvent<TDetail>(name: SidebarEventName, detail?: TDetail) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}


import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { mountSidebar, toggleSidebarVisibility, unmountSidebar } from './mountSidebar';
import { observeWhatsAppNavigation } from './whatsappObserver';

function ContentScriptController() {
  useEffect(() => {
    const cleanup = observeWhatsAppNavigation((shouldShow) => {
      if (shouldShow) {
        mountSidebar();
      } else {
        unmountSidebar();
      }
    });

    const handleKeyboardShortcut = (event: KeyboardEvent) => {
      if (event.altKey && event.shiftKey && event.code === 'KeyM') {
        toggleSidebarVisibility();
      }
    };

    window.addEventListener('keydown', handleKeyboardShortcut);

    return () => {
      cleanup();
      window.removeEventListener('keydown', handleKeyboardShortcut);
      unmountSidebar();
    };
  }, []);

  return null;
}

function bootstrap() {
  if (document.getElementById('sudarshan-content-controller')) return;

  const host = document.createElement('div');
  host.id = 'sudarshan-content-controller';
  host.hidden = true;
  (document.body ?? document.documentElement).appendChild(host);

  createRoot(host).render(<ContentScriptController />);
}

bootstrap();

export {};

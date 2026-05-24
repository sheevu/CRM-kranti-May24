import { createRoot, type Root } from 'react-dom/client';
import App from '../sidebar/App';

const HOST_ID = 'sudarshan-ai-munshi-host';
const HOST_STYLE_ID = 'sudarshan-ai-munshi-host-style';

type MountState = {
  host: HTMLDivElement;
  root: Root;
  container: HTMLDivElement;
};

declare global {
  interface Window {
    __sudarshanSidebarMount?: MountState;
  }
}

function ensureHost(): MountState {
  const existing = window.__sudarshanSidebarMount;
  if (existing) {
    return existing;
  }

  const host = document.createElement('div');
  host.id = HOST_ID;
  host.className = 'sudarshan-ai-munshi-host';

  const container = document.createElement('div');
  container.id = 'sudarshan-ai-munshi-root';
  container.className = 'sudarshan-ai-munshi-root';

  const root = createRoot(container);

  host.appendChild(container);
  (document.body ?? document.documentElement).appendChild(host);

  const mountState: MountState = { host, root, container };
  window.__sudarshanSidebarMount = mountState;
  return mountState;
}

function injectHostStyles() {
  if (document.getElementById(HOST_STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = HOST_STYLE_ID;
  style.textContent = `
    .sudarshan-ai-munshi-host {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 2147483647;
      pointer-events: none;
      width: min(388px, calc(100vw - 32px));
      height: min(100vh - 32px, 980px);
      max-height: calc(100vh - 32px);
    }

    .sudarshan-ai-munshi-root {
      pointer-events: auto;
      width: 100%;
      height: 100%;
      min-height: 100%;
    }

    .sudarshan-ai-munshi-host.is-hidden {
      display: none;
    }
  `;

  (document.head ?? document.documentElement).appendChild(style);
}

function setHidden(hidden: boolean) {
  const mount = window.__sudarshanSidebarMount;
  if (!mount) return;
  mount.host.classList.toggle('is-hidden', hidden);
}

export function mountSidebar() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const existingHost = document.getElementById(HOST_ID);
  if (existingHost && window.__sudarshanSidebarMount) {
    setHidden(false);
    return;
  }

  injectHostStyles();
  const { root } = ensureHost();

  root.render(<App />);
}

export function unmountSidebar() {
  const mount = window.__sudarshanSidebarMount;
  if (!mount) return;
  mount.root.unmount();
  mount.host.remove();
  delete window.__sudarshanSidebarMount;
}

export function toggleSidebarVisibility() {
  const mount = window.__sudarshanSidebarMount;
  if (!mount) return;
  const isHidden = mount.host.classList.contains('is-hidden');
  setHidden(!isHidden);
}

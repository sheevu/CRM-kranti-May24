import type { SidebarTheme } from './types';

const STORAGE_KEY = 'sudarshan.sidebar.settings';

export interface SidebarSettings {
  theme: SidebarTheme;
  isCollapsed: boolean;
}

function getDefaultSettings(): SidebarSettings {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? true;
  return {
    theme: prefersDark ? 'dark' : 'light',
    isCollapsed: false,
  };
}

function getChromeStorage() {
  const maybeChrome = globalThis as typeof globalThis & {
    chrome?: {
      storage?: {
        local?: {
          get: (keys: string[] | string | null | Record<string, unknown>, callback: (items: Record<string, unknown>) => void) => void;
          set: (items: Record<string, unknown>, callback?: () => void) => void;
        };
      };
    };
  };

  return maybeChrome.chrome?.storage?.local ?? null;
}

export async function loadSidebarSettings(): Promise<SidebarSettings> {
  const storage = getChromeStorage();
  if (!storage) {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultSettings();

    try {
      const parsed = JSON.parse(raw) as Partial<SidebarSettings>;
      return {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        isCollapsed: Boolean(parsed.isCollapsed),
      };
    } catch {
      return getDefaultSettings();
    }
  }

  return await new Promise<SidebarSettings>((resolve) => {
    storage.get({ [STORAGE_KEY]: getDefaultSettings() }, (items) => {
      const stored = items[STORAGE_KEY] as Partial<SidebarSettings> | undefined;
      resolve({
        theme: stored?.theme === 'light' ? 'light' : 'dark',
        isCollapsed: Boolean(stored?.isCollapsed),
      });
    });
  });
}

export async function saveSidebarSettings(settings: SidebarSettings) {
  const storage = getChromeStorage();
  if (!storage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return;
  }

  await new Promise<void>((resolve) => {
    storage.set({ [STORAGE_KEY]: settings }, () => resolve());
  });
}

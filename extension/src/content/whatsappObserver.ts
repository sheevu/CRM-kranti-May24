const WHATSAPP_PATH_PREFIXES = ['/', '/chat', '/send', '/status', '/calls'];

function isWhatsAppWeb(): boolean {
  return window.location.hostname.includes('whatsapp.com');
}

function shouldMountOnCurrentRoute(): boolean {
  if (!isWhatsAppWeb()) return false;
  if (window.location.hostname === 'web.whatsapp.com') return true;
  return WHATSAPP_PATH_PREFIXES.some((prefix) => window.location.pathname.startsWith(prefix));
}

export function observeWhatsAppNavigation(onRouteChange: (shouldShow: boolean) => void) {
  let lastUrl = window.location.href;
  const emit = () => {
    const shouldShow = shouldMountOnCurrentRoute();
    onRouteChange(shouldShow);
  };

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function pushStatePatched(...args) {
    const result = originalPushState.apply(this, args as never);
    emit();
    return result;
  };

  history.replaceState = function replaceStatePatched(...args) {
    const result = originalReplaceState.apply(this, args as never);
    emit();
    return result;
  };

  const observer = new MutationObserver(() => {
    if (window.location.href !== lastUrl) {
      lastUrl = window.location.href;
      emit();
    }
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
  });

  window.addEventListener('popstate', emit);
  window.addEventListener('hashchange', emit);

  emit();

  return () => {
    observer.disconnect();
    history.pushState = originalPushState;
    history.replaceState = originalReplaceState;
    window.removeEventListener('popstate', emit);
    window.removeEventListener('hashchange', emit);
  };
}

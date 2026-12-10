/**
 * Display Advertising Configuration (Google AdSense Ready)
 *
 * Disabled by default (`enabled: false`).
 * Do NOT add placeholder publisher or slot IDs here; supply real credentials
 * and collect user consent before setting `enabled: true` and `mode: 'live'`.
 */
export const adsConfig = {
  enabled: false,
  mode: 'placeholder', // 'disabled' | 'placeholder' | 'live'
  provider: 'adsense',
  clientId: '', // e.g. 'ca-pub-xxxxxxxxxxxxxxxx'
  requireConsent: true,
  hasUserConsent: false,
  slots: {
    homepage: '',
    dashboard: '',
    gallery: '',
    tools: '',
    footer: ''
  }
};

export const AD_SLOT_SPECS = {
  homepage: {
    title: 'Homepage Responsive Banner',
    dimensions: '320×50 Mobile · 728×90 Desktop'
  },
  dashboard: {
    title: 'Dashboard Mid-Section Banner',
    dimensions: '320×50 Mobile · 728×90 Desktop'
  },
  gallery: {
    title: 'UI Gallery Section Banner',
    dimensions: '320×50 Mobile · 728×90 Desktop'
  },
  tools: {
    title: 'Workspace Tool Footer Banner',
    dimensions: '320×50 Mobile · 728×90 Desktop'
  },
  footer: {
    title: 'Global Pre-Footer Banner',
    dimensions: '320×50 Mobile · 728×90 Desktop'
  }
};

export function canActivateLiveAds(config, slotKey) {
  if (!config || !config.enabled || config.mode !== 'live') {
    return false;
  }
  if (config.provider !== 'adsense') {
    return false;
  }
  if (typeof config.clientId !== 'string' || !/^ca-pub-\d{10,}$/.test(config.clientId.trim())) {
    return false;
  }
  if (!config.slots || !config.slots[slotKey]) {
    return false;
  }
  if (config.requireConsent && !config.hasUserConsent) {
    return false;
  }
  return true;
}

let adSenseScriptPromise = null;

/**
 * Lazily injects the official Google AdSense script only when live ads are explicitly enabled,
 * configured with a valid publisher ID, and user consent requirements are satisfied.
 */
export function loadAdSenseScriptOnce(clientId) {
  if (typeof document === 'undefined') {
    return Promise.resolve(false);
  }
  if (!clientId || !/^ca-pub-\d{10,}$/.test(clientId.trim())) {
    return Promise.resolve(false);
  }
  if (adSenseScriptPromise) {
    return adSenseScriptPromise;
  }

  adSenseScriptPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-studio-adsense="true"]');
    if (existing) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.studioAdsense = 'true';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      clientId.trim()
    )}`;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return adSenseScriptPromise;
}

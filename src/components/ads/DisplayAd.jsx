import { useEffect, useState } from 'react';
import { Megaphone, ShieldAlert } from 'lucide-react';
import {
  AD_SLOT_SPECS,
  adsConfig,
  canActivateLiveAds,
  loadAdSenseScriptOnce
} from '../../config/ads';

/**
 * Reusable responsive display advertisement container.
 * - Reserves layout height to minimize CLS.
 * - Renders null when `mode === 'disabled'`.
 * - Renders a clearly labeled non-clickable development placeholder when disabled/unconfigured.
 * - Loads official AdSense script only when `canActivateLiveAds` returns true.
 */
export default function DisplayAd({ slotKey = 'homepage', className = '' }) {
  const isDisabled = adsConfig.mode === 'disabled';
  const liveReady = canActivateLiveAds(adsConfig, slotKey);
  const spec = AD_SLOT_SPECS[slotKey] || AD_SLOT_SPECS.homepage;
  const slotId = adsConfig.slots?.[slotKey] || '';

  const [scriptState, setScriptState] = useState(liveReady ? 'loading' : 'idle'); // 'idle' | 'loading' | 'ready' | 'error'

  useEffect(() => {
    if (!liveReady) return undefined;
    let active = true;

    loadAdSenseScriptOnce(adsConfig.clientId).then((loaded) => {
      if (!active) return;
      if (!loaded) {
        setScriptState('error');
        return;
      }
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        setScriptState('ready');
      } catch {
        setScriptState('error');
      }
    });

    return () => {
      active = false;
    };
  }, [liveReady, slotId]);

  if (isDisabled) {
    return null;
  }

  return (
    <aside
      aria-label={liveReady ? 'Sponsored Advertisement' : 'Advertisement slot placeholder'}
      className={`w-full my-1 ${className}`}
    >
      <div
        className="w-full min-h-[84px] sm:min-h-[96px] rounded-2xl border border-dashed px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 transition-colors"
        style={{
          backgroundColor: 'var(--surface-primary)',
          borderColor: 'var(--border-strong)'
        }}
      >
        {!liveReady ? (
          <>
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                <Megaphone className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-(--surface-muted) text-(--text-secondary)">
                    Ad Placement · {slotKey}
                  </span>
                  <span className="text-xs font-semibold text-(--text-primary) truncate">
                    {spec.title}
                  </span>
                </div>
                <p className="text-[11px] text-(--text-muted) mt-0.5">
                  Reserved responsive container ({spec.dimensions}). Configure{' '}
                  <code className="font-mono">src/config/ads.js</code> &amp; user consent to enable.
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg border shrink-0 text-(--text-muted)" style={{ borderColor: 'var(--border-color)' }}>
              {adsConfig.enabled ? 'Awaiting Slot / Consent' : 'AdSense Disabled (Dev Mode)'}
            </span>
          </>
        ) : scriptState === 'error' ? (
          <div className="w-full flex items-center justify-center gap-2 text-xs text-(--text-muted)">
            <ShieldAlert className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>Advertisement container unavailable (blocked or offline).</span>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center justify-center">
            {scriptState === 'loading' && (
              <div
                aria-busy="true"
                className="w-full max-w-[728px] h-[72px] rounded-xl bg-(--surface-muted) animate-pulse"
              />
            )}
            <ins
              className="adsbygoogle block w-full"
              style={{ display: 'block', minHeight: '72px' }}
              data-ad-client={adsConfig.clientId}
              data-ad-slot={slotId}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        )}
      </div>
    </aside>
  );
}

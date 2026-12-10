import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Palette, Type, LayoutTemplate, ThumbsUp, AlertTriangle } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/clipboard';

export default function GalleryThemePanel({ item }) {
  const [copiedHex, setCopiedHex] = useState(null);
  const [copyError, setCopyError] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyHex = async (hex) => {
    setCopyError('');
    const result = await copyTextToClipboard(hex);
    if (!result.ok) {
      setCopyError(result.error || 'Could not copy color code.');
      return;
    }
    setCopiedHex(hex);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedHex(null), 1800);
  };

  const swatches = [
    { label: 'Primary Color', hex: item.primaryColor },
    { label: 'Accent Color', hex: item.accentColor },
    { label: 'Light Background', hex: item.lightBackground }
  ];

  return (
    <aside aria-label="Theme Design Tokens and Guidance" className="studio-panel p-5 flex flex-col gap-5">
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-color)' }}>
        <h2 className="text-sm font-bold flex items-center gap-2 text-(--text-primary)">
          <span className="w-7 h-7 rounded-lg bg-fuchsia-500/12 text-fuchsia-600 dark:text-fuchsia-300 flex items-center justify-center">
            <Palette className="w-4 h-4" aria-hidden="true" />
          </span>
          Theme Tokens &amp; Architecture
        </h2>
      </div>

      {copyError && (
        <p role="alert" className="text-xs text-red-500">
          {copyError}
        </p>
      )}

      {/* Color Swatches */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {swatches.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          return (
            <div
              key={swatch.label}
              className="p-3 rounded-xl border flex items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-lg border shrink-0"
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: 'var(--border-strong)'
                  }}
                />
                <div className="min-w-0">
                  <div className="text-[11px] text-(--text-muted) truncate">{swatch.label}</div>
                  <div className="font-mono text-xs font-bold text-(--text-primary)">{swatch.hex}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                aria-label={`Copy ${swatch.label} ${swatch.hex}`}
                className="p-1.5 rounded-lg border cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted) shrink-0"
                style={{ borderColor: 'var(--border-color)' }}
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Typography & Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div
          className="p-3.5 rounded-xl border flex flex-col gap-1.5"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="font-semibold text-(--text-primary) flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            Font Family &amp; Typography
          </div>
          <div className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">{item.fonts}</div>
          <p className="text-(--text-secondary) leading-relaxed">{item.typographyNotes}</p>
        </div>

        <div
          className="p-3.5 rounded-xl border flex flex-col gap-1.5"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="font-semibold text-(--text-primary) flex items-center gap-1.5">
            <LayoutTemplate className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            Layout Notes
          </div>
          <p className="text-(--text-secondary) leading-relaxed">{item.layoutNotes}</p>
        </div>
      </div>

      {/* Use When & Avoid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div
          className="p-3.5 rounded-xl border flex flex-col gap-1.5"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
            <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
            Use This When
          </div>
          <p className="text-(--text-secondary) leading-relaxed">{item.useWhen}</p>
        </div>

        <div
          className="p-3.5 rounded-xl border flex flex-col gap-1.5"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Avoid When
          </div>
          <p className="text-(--text-secondary) leading-relaxed">{item.avoid}</p>
        </div>
      </div>
    </aside>
  );
}

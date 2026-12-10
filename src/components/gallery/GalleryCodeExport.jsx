import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Check, Clipboard, AlertCircle, FileCode } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/clipboard';

function extractCssVariablesBlock(rawCss) {
  if (!rawCss) return '';
  const blocks = rawCss.match(/\/\*[\s\S]*?VARIABLES[\s\S]*?\*\/|^[^{]+\{[\s\S]*?--[\s\S]*?\}/gm);
  if (blocks && blocks.length > 0) {
    return blocks.slice(0, 2).join('\n\n').trim();
  }
  return rawCss.split('\n').slice(0, 45).join('\n').trim();
}

function buildTailwindThemeBlock(item) {
  const fontStack = item.fonts
    .split(',')
    .map((f) => (f.trim().includes(' ') ? `"${f.trim()}"` : f.trim()))
    .join(', ');

  return `@import "tailwindcss";

@theme {
  --color-brand-primary: ${item.primaryColor};
  --color-brand-accent: ${item.accentColor};
  --color-surface-light: ${item.lightBackground};
  --color-surface-dark: ${item.darkBackground};
  --font-display: ${fontStack};
}`;
}

function extractScreenCode(rawJsx, screenId, item) {
  if (!rawJsx) {
    return `// Loading source for ${item.name} (${screenId})...`;
  }

  const startMarker = `// [SCREEN_START: ${screenId}]`;
  const endMarker = `// [SCREEN_END: ${screenId}]`;
  const helpersStart = '// [HELPERS_START]';
  const helpersEnd = '// [HELPERS_END]';

  const importLines = rawJsx
    .split('\n')
    .filter((line) => line.startsWith('import '))
    .join('\n');

  const hStart = rawJsx.indexOf(helpersStart);
  const hEnd = rawJsx.indexOf(helpersEnd);
  const helpersBlock =
    hStart !== -1 && hEnd !== -1
      ? rawJsx.slice(hStart + helpersStart.length, hEnd).trim()
      : '';

  const sStart = rawJsx.indexOf(startMarker);
  const sEnd = rawJsx.indexOf(endMarker);
  const screenBlock =
    sStart !== -1 && sEnd !== -1
      ? rawJsx.slice(sStart + startMarker.length, sEnd).trim()
      : rawJsx;

  return `/**
 * ${item.name} — Screen: "${screenId}"
 * Assumptions:
 *   - React 19 + lucide-react icons
 *   - Scoped stylesheet (${item.id}.css) imported with data-theme="light" | "dark"
 */
${importLines}

${helpersBlock ? `${helpersBlock}\n\n` : ''}${screenBlock}`;
}

export default function GalleryCodeExport({ item, activeScreen }) {
  const [rawJsx, setRawJsx] = useState('');
  const [rawCss, setRawCss] = useState('');
  const [loadError, setLoadError] = useState('');
  const [activeTab, setActiveTab] = useState('screen'); // 'css' | 'tailwind' | 'screen'
  const [copiedKey, setCopiedKey] = useState(null);
  const [copyError, setCopyError] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSources() {
      try {
        const [jsxMod, cssMod] = await Promise.all([
          item.rawComponentLoader(),
          item.rawCssLoader()
        ]);
        if (!cancelled) {
          setRawJsx(jsxMod.default || '');
          setRawCss(cssMod.default || '');
          setLoadError('');
        }
      } catch {
        if (!cancelled) {
          setLoadError('Unable to load raw source files for this sample.');
        }
      }
    }

    loadSources();
    return () => {
      cancelled = true;
    };
  }, [item]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const cssVariablesCode = useMemo(() => extractCssVariablesBlock(rawCss), [rawCss]);
  const tailwindThemeCode = useMemo(() => buildTailwindThemeBlock(item), [item]);
  const screenSourceCode = useMemo(
    () => extractScreenCode(rawJsx, activeScreen, item),
    [activeScreen, item, rawJsx]
  );

  const activeCode =
    activeTab === 'css'
      ? cssVariablesCode
      : activeTab === 'tailwind'
        ? tailwindThemeCode
        : screenSourceCode;

  const handleCopy = async (key, text) => {
    setCopyError('');
    const result = await copyTextToClipboard(text);
    if (!result.ok) {
      setCopyError(result.error || 'Clipboard copy failed.');
      return;
    }
    setCopiedKey(key);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section aria-label="Code Export" className="studio-panel p-5 flex flex-col gap-4">
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div>
          <h2 className="text-sm font-bold flex items-center gap-2 text-(--text-primary)">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </span>
            Export Tokens &amp; Screen Code
          </h2>
          <p className="text-xs text-(--text-muted) mt-0.5">
            Copy scoped CSS variables, Tailwind v4 <code className="font-mono">@theme</code> tokens,
            or the active screen implementation.
          </p>
        </div>

        {/* Three Required Copy Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: 'css', label: 'Copy CSS Variables', code: cssVariablesCode },
            { key: 'tailwind', label: 'Copy Tailwind v4 @theme', code: tailwindThemeCode },
            { key: 'screen', label: 'Copy Screen Code', code: screenSourceCode }
          ].map((action) => {
            const isCopied = copiedKey === action.key;
            return (
              <button
                key={action.key}
                type="button"
                onClick={() => handleCopy(action.key, action.code)}
                disabled={!action.code}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors disabled:opacity-50 text-(--text-primary) hover:bg-(--surface-muted)"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>{action.label}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {(copyError || loadError) && (
        <div
          role="alert"
          className="p-2.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 text-xs flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copyError || loadError}</span>
        </div>
      )}

      {/* Code Inspection Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {[
          { id: 'screen', label: `Screen JSX (${activeScreen})` },
          { id: 'css', label: 'CSS Variables' },
          { id: 'tailwind', label: 'Tailwind v4 @theme' }
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                active
                  ? 'btn-studio-primary'
                  : 'text-(--text-secondary) hover:text-(--text-primary) bg-(--surface-primary)'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <pre
        className="p-4 rounded-2xl border font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[340px] overflow-y-auto select-all"
        style={{
          backgroundColor: 'var(--surface-code)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
      >
        <code>{activeCode}</code>
      </pre>
    </section>
  );
}

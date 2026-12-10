import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Sliders,
  Code,
  Clipboard,
  Check,
  Sparkles,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';
import DisplayAd from './ads/DisplayAd';

const DEFAULTS = {
  borderRadius: 16,
  blurAmount: 14,
  shadowBlur: 24,
  glowIntensity: 10,
  accentColor: 'indigo'
};

const ACCENT_OPTIONS = [
  { id: 'indigo', label: 'Electric Indigo', hex: '#6366f1', rgb: '99, 102, 241' },
  { id: 'violet', label: 'Studio Violet', hex: '#a855f7', rgb: '168, 85, 247' },
  { id: 'fuchsia', label: 'Vibrant Rose', hex: '#ec4899', rgb: '236, 72, 153' },
  { id: 'cyan', label: 'Electric Cyan', hex: '#06b6d4', rgb: '6, 182, 212' },
  { id: 'emerald', label: 'Mint Emerald', hex: '#10b981', rgb: '16, 185, 129' }
];

function renderHighlightedLine(line, mode, isLightTheme) {
  const trimmed = line.trim();
  const commentColor = isLightTheme ? '#64748b' : '#64748b';
  const keyColor = isLightTheme ? '#4338ca' : '#a5b4fc';
  const valueColor = isLightTheme ? '#0f172a' : '#f1f5f9';
  const accentColor = isLightTheme ? '#be185d' : '#f472b6';

  if (trimmed.startsWith('<!--') || trimmed.startsWith('/*')) {
    return <span style={{ color: commentColor }}>{line}</span>;
  }

  if (mode === 'css') {
    const colonIndex = line.indexOf(':');
    if (colonIndex !== -1 && !trimmed.endsWith('{')) {
      const prop = line.slice(0, colonIndex);
      const val = line.slice(colonIndex);
      return (
        <>
          <span style={{ color: keyColor }}>{prop}</span>
          <span style={{ color: valueColor }}>{val}</span>
        </>
      );
    }
    return <span style={{ color: accentColor }}>{line}</span>;
  }

  // Tailwind / HTML line highlighting
  const classAttrMatch = line.match(/^(.*?class=)"([^"]*)"(.*)$/);
  if (classAttrMatch) {
    return (
      <>
        <span style={{ color: accentColor }}>{classAttrMatch[1]}</span>
        <span style={{ color: keyColor }}>&quot;{classAttrMatch[2]}&quot;</span>
        <span style={{ color: accentColor }}>{classAttrMatch[3]}</span>
      </>
    );
  }
  if (trimmed.startsWith('<')) {
    return <span style={{ color: accentColor }}>{line}</span>;
  }
  return <span style={{ color: valueColor }}>{line}</span>;
}

function CodeBlock({ code, mode, isLightTheme }) {
  const lines = code.split('\n');
  return (
    <pre
      className="p-4 rounded-xl font-mono text-[11px] overflow-x-auto min-h-[156px] leading-relaxed border select-all"
      style={{
        backgroundColor: 'var(--surface-code)',
        borderColor: 'var(--border-color)'
      }}
    >
      <code>
        {lines.map((line, index) => (
          <div key={index} className="whitespace-pre">
            {renderHighlightedLine(line, mode, isLightTheme)}
          </div>
        ))}
      </code>
    </pre>
  );
}

export default function CodeBuilder({ theme }) {
  const [borderRadius, setBorderRadius] = useState(DEFAULTS.borderRadius);
  const [blurAmount, setBlurAmount] = useState(DEFAULTS.blurAmount);
  const [shadowBlur, setShadowBlur] = useState(DEFAULTS.shadowBlur);
  const [glowIntensity, setGlowIntensity] = useState(DEFAULTS.glowIntensity);
  const [accentColor, setAccentColor] = useState(DEFAULTS.accentColor);
  const [previewSurface, setPreviewSurface] = useState('auto'); // 'auto' | 'dark' | 'light'

  const [copiedTarget, setCopiedTarget] = useState(null); // 'tailwind' | 'css' | null
  const [copyError, setCopyError] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeAccent = useMemo(
    () => ACCENT_OPTIONS.find((c) => c.id === accentColor) || ACCENT_OPTIONS[0],
    [accentColor]
  );

  const effectivePreviewMode = previewSurface === 'auto' ? theme : previewSurface;
  const isLightPreview = effectivePreviewMode === 'light';

  // Single source of truth used by both the live preview card and the exported code strings
  const styleSpec = useMemo(() => {
    const bgRgba = isLightPreview ? 'rgba(255, 255, 255, 0.78)' : 'rgba(15, 23, 42, 0.62)';
    const borderRgba = isLightPreview
      ? 'rgba(99, 102, 241, 0.24)'
      : 'rgba(255, 255, 255, 0.16)';
    const dropShadow = isLightPreview
      ? `0 12px ${shadowBlur}px rgba(79, 70, 229, 0.14)`
      : `0 12px ${shadowBlur}px rgba(0, 0, 0, 0.45)`;
    const glowAlpha = isLightPreview ? '0.28' : '0.42';
    const glowShadow = `0 0 ${glowIntensity}px rgba(${activeAccent.rgb}, ${glowAlpha})`;

    return {
      bgRgba,
      borderRgba,
      boxShadow: `${dropShadow}, ${glowShadow}`,
      twBg: isLightPreview ? 'bg-white/78' : 'bg-slate-900/62',
      twBorder: isLightPreview ? 'border-indigo-500/24' : 'border-white/16',
      twTitle: isLightPreview ? 'text-slate-900' : 'text-white',
      twBody: isLightPreview ? 'text-slate-600' : 'text-slate-300',
      twShadow: isLightPreview
        ? `shadow-[0_12px_${shadowBlur}px_rgba(79,70,229,0.14),0_0_${glowIntensity}px_rgba(${activeAccent.rgb.replace(/,\s*/g, ',')},0.28)]`
        : `shadow-[0_12px_${shadowBlur}px_rgba(0,0,0,0.45),0_0_${glowIntensity}px_rgba(${activeAccent.rgb.replace(/,\s*/g, ',')},0.42)]`
    };
  }, [activeAccent.rgb, glowIntensity, isLightPreview, shadowBlur]);

  const tailwindSnippet = useMemo(
    () =>
      `<!-- Tailwind CSS v4 Card (${effectivePreviewMode} surface) -->
<div class="${styleSpec.twBg} backdrop-blur-[${blurAmount}px] rounded-[${borderRadius}px] border ${styleSpec.twBorder} ${styleSpec.twShadow} p-6">
  <h3 class="${styleSpec.twTitle} text-lg font-bold">Refracted Mesh Card</h3>
  <p class="${styleSpec.twBody} text-xs mt-1">
    Radius ${borderRadius}px · Blur ${blurAmount}px · Glow ${glowIntensity}px
  </p>
</div>`,
    [blurAmount, borderRadius, effectivePreviewMode, glowIntensity, styleSpec]
  );

  const cssSnippet = useMemo(
    () =>
      `/* CSS Configuration (${effectivePreviewMode} surface) */
.refracted-mesh-card {
  background: ${styleSpec.bgRgba};
  backdrop-filter: blur(${blurAmount}px);
  -webkit-backdrop-filter: blur(${blurAmount}px);
  border-radius: ${borderRadius}px;
  border: 1px solid ${styleSpec.borderRgba};
  box-shadow: ${styleSpec.boxShadow};
  padding: 24px;
}`,
    [blurAmount, borderRadius, effectivePreviewMode, styleSpec]
  );

  const handleCopy = async (target, text) => {
    setCopyError('');
    const result = await copyTextToClipboard(text);
    if (!result.ok) {
      setCopyError(result.error || 'Unable to copy to clipboard.');
      return;
    }
    setCopiedTarget(target);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedTarget(null), 2000);
  };

  const handleReset = () => {
    setBorderRadius(DEFAULTS.borderRadius);
    setBlurAmount(DEFAULTS.blurAmount);
    setShadowBlur(DEFAULTS.shadowBlur);
    setGlowIntensity(DEFAULTS.glowIntensity);
    setAccentColor(DEFAULTS.accentColor);
    setPreviewSurface('auto');
    setCopiedTarget(null);
    setCopyError('');
  };

  const isModified =
    borderRadius !== DEFAULTS.borderRadius ||
    blurAmount !== DEFAULTS.blurAmount ||
    shadowBlur !== DEFAULTS.shadowBlur ||
    glowIntensity !== DEFAULTS.glowIntensity ||
    accentColor !== DEFAULTS.accentColor ||
    previewSurface !== 'auto';

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row gap-6">
      {/* Configuration Controls Sidebar */}
      <aside aria-label="CSS Style Controls" className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
        <div className="studio-panel p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <h1 className="flex items-center gap-2 font-bold text-sm text-(--text-primary)">
              <span className="w-7 h-7 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                <Sliders className="w-4 h-4" aria-hidden="true" />
              </span>
              <span>CSS Variables Studio</span>
            </h1>
            <button
              type="button"
              onClick={handleReset}
              disabled={!isModified}
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Reset
            </button>
          </div>
          <p className="text-xs leading-relaxed text-(--text-secondary)">
            Tune card geometry, blur, shadows, and glow intensity. The live canvas and exported
            Tailwind/CSS snippets stay synchronized.
          </p>
        </div>

        <div className="studio-panel p-5 flex flex-col gap-4">
          {[
            {
              id: 'builder-radius',
              label: 'Border Radius',
              min: 0,
              max: 50,
              value: borderRadius,
              setter: setBorderRadius
            },
            {
              id: 'builder-blur',
              label: 'Backdrop Blur',
              min: 0,
              max: 40,
              value: blurAmount,
              setter: setBlurAmount
            },
            {
              id: 'builder-shadow',
              label: 'Shadow Blur',
              min: 0,
              max: 60,
              value: shadowBlur,
              setter: setShadowBlur
            },
            {
              id: 'builder-glow',
              label: 'Glow Intensity',
              min: 0,
              max: 30,
              value: glowIntensity,
              setter: setGlowIntensity
            }
          ].map((ctrl) => (
            <div key={ctrl.id} className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor={ctrl.id} className="text-(--text-secondary)">
                  {ctrl.label}
                </label>
                <span className="font-mono text-(--text-primary)">{ctrl.value}px</span>
              </div>
              <input
                id={ctrl.id}
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.value}
                onChange={(e) => ctrl.setter(Number(e.target.value))}
                className="w-full accent-indigo-600 dark:accent-indigo-400 cursor-pointer"
              />
            </div>
          ))}

          {/* Accent Color Picker */}
          <div
            className="flex flex-col gap-2 pt-3 border-t"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase font-bold tracking-wider text-(--text-muted)">
                Accent Glow Color
              </span>
              <span className="text-[11px] font-mono text-(--text-secondary)">
                {activeAccent.label}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              {ACCENT_OPTIONS.map((color) => {
                const selected = accentColor === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    aria-label={`Select ${color.label} glow`}
                    aria-pressed={selected}
                    onClick={() => setAccentColor(color.id)}
                    className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform ${
                      selected
                        ? 'scale-110 border-slate-900 dark:border-white ring-2 ring-indigo-500/45'
                        : 'border-black/15 dark:border-white/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Preview & Code Export Area */}
      <section aria-label="Live Preview and Code Export" className="flex-1 min-w-0 flex flex-col gap-5">
        {/* Preview Canvas Toolbar + Viewport */}
        <div className="studio-panel p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-(--text-primary)">
              Live Component Preview
            </span>

            <div
              role="group"
              aria-label="Preview backdrop mode"
              className="flex items-center gap-1 p-1 rounded-xl border"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              {[
                { id: 'auto', label: 'Match Theme' },
                { id: 'dark', label: 'Dark Canvas' },
                { id: 'light', label: 'Light Canvas' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPreviewSurface(opt.id)}
                  aria-pressed={previewSurface === opt.id}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-all ${
                    previewSurface === opt.id
                      ? 'btn-studio-primary'
                      : 'text-(--text-secondary) hover:text-(--text-primary)'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col items-center justify-center min-h-[300px] rounded-2xl border p-6 sm:p-10 relative overflow-hidden transition-colors"
            style={{
              backgroundColor: isLightPreview ? '#eef2ff' : '#090d16',
              borderColor: 'var(--border-color)'
            }}
          >
            {/* Mesh blobs behind frosted card so backdrop-blur & neon glow pop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/4 left-1/4 w-52 h-52 rounded-full blur-3xl opacity-45"
              style={{ backgroundColor: activeAccent.hex }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-35"
              style={{ backgroundColor: '#ec4899' }}
            />

            {/* Live Preview Card */}
            <div
              className="w-full max-w-sm p-6 relative z-10 border transition-all duration-150"
              style={{
                backgroundColor: styleSpec.bgRgba,
                borderColor: styleSpec.borderRgba,
                backdropFilter: `blur(${blurAmount}px)`,
                WebkitBackdropFilter: `blur(${blurAmount}px)`,
                borderRadius: `${borderRadius}px`,
                boxShadow: styleSpec.boxShadow
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border"
                  style={{
                    color: isLightPreview ? '#4338ca' : activeAccent.hex,
                    backgroundColor: isLightPreview
                      ? 'rgba(99, 102, 241, 0.1)'
                      : 'rgba(255, 255, 255, 0.08)',
                    borderColor: isLightPreview
                      ? 'rgba(99, 102, 241, 0.25)'
                      : 'rgba(255, 255, 255, 0.16)'
                  }}
                >
                  Interactive Code Sandbox
                </span>
                <Sparkles
                  className="w-4 h-4"
                  style={{ color: activeAccent.hex }}
                  aria-hidden="true"
                />
              </div>

              <h2
                className="text-lg font-bold"
                style={{ color: isLightPreview ? '#0f172a' : '#ffffff' }}
              >
                Refracted Mesh Card
              </h2>
              <p
                className="text-xs leading-relaxed mt-2"
                style={{ color: isLightPreview ? '#475569' : '#cbd5e1' }}
              >
                AbhijayShah &middot; VIT Bhopal University. Shadow blur is{' '}
                <strong style={{ color: isLightPreview ? '#0f172a' : '#ffffff' }}>
                  {shadowBlur}px
                </strong>
                , backdrop blur is{' '}
                <strong style={{ color: isLightPreview ? '#0f172a' : '#ffffff' }}>
                  {blurAmount}px
                </strong>
                , and border radius is{' '}
                <strong style={{ color: isLightPreview ? '#0f172a' : '#ffffff' }}>
                  {borderRadius}px
                </strong>
                .
              </p>

              <div
                className="mt-4 pt-3 border-t flex justify-between items-center text-[11px]"
                style={{
                  borderColor: isLightPreview
                    ? 'rgba(99, 102, 241, 0.16)'
                    : 'rgba(255, 255, 255, 0.12)',
                  color: isLightPreview ? '#64748b' : '#94a3b8'
                }}
              >
                <span>VIT Bhopal University</span>
                <span>UI/UX Studio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Synchronized Code Output Panel */}
        <div className="studio-panel p-5 flex flex-col gap-4">
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <span className="text-xs sm:text-sm font-bold flex items-center gap-2 text-(--text-primary)">
              <span className="w-6 h-6 rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                <Code className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              Export Configurations
            </span>
            <span className="text-[11px] text-(--text-muted)">
              Generated code updates live to match preview tokens
            </span>
          </div>

          {copyError && (
            <div
              role="alert"
              className="p-2.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 text-xs flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copyError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* Tailwind Output */}
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex justify-between items-center text-[11px]">
                <span className="font-semibold tracking-wider uppercase text-(--text-muted)">
                  Tailwind Utility Classes
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('tailwind', tailwindSnippet)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-colors text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  {copiedTarget === 'tailwind' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied Tailwind</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span>Copy Tailwind</span>
                    </>
                  )}
                </button>
              </div>
              <CodeBlock
                code={tailwindSnippet}
                mode="tailwind"
                isLightTheme={theme === 'light'}
              />
            </div>

            {/* Raw CSS Output */}
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex justify-between items-center text-[11px]">
                <span className="font-semibold tracking-wider uppercase text-(--text-muted)">
                  Raw CSS Stylesheet
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('css', cssSnippet)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-colors text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  {copiedTarget === 'css' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied CSS</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                      <span>Copy CSS</span>
                    </>
                  )}
                </button>
              </div>
              <CodeBlock
                code={cssSnippet}
                mode="css"
                isLightTheme={theme === 'light'}
              />
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* Tool Page Display Ad Placement (Below Code Builder Workspace) */}
      <DisplayAd slotKey="tools" />
    </div>
  );
}

import { ArrowUpRight, Layers, Sparkles, Clock } from 'lucide-react';

function renderMiniPreview(item) {
  const { primaryColor, accentColor, lightBackground, previewVariant } = item;

  switch (previewVariant) {
    case 'hospital':
      return (
        <div
          className="h-36 rounded-xl border p-3 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: lightBackground, borderColor: 'rgba(15, 110, 140, 0.2)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }} />
              <span className="h-2 w-16 rounded bg-[#0F2732]/80" />
            </div>
            <span
              className="h-4 w-14 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2 items-center">
            <div className="col-span-2 flex flex-col gap-1.5">
              <span className="h-2.5 w-24 rounded bg-[#0F2732]/85" />
              <span className="h-2 w-28 rounded bg-[#0F2732]/30" />
              <span className="h-4 w-16 rounded-md mt-0.5" style={{ backgroundColor: primaryColor }} />
            </div>
            <div className="h-14 rounded-lg bg-white border border-[#0F6E8C]/20 p-1.5 flex flex-col justify-between">
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: '#D8EEF4' }} />
              <span className="h-1.5 w-full rounded bg-[#0F6E8C]/35" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-5 rounded bg-white border border-[#0F6E8C]/15 px-1.5 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: primaryColor }} />
                <span className="h-1.5 flex-1 rounded bg-[#0F2732]/20" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'pos':
      return (
        <div
          className="h-36 rounded-xl border p-2.5 grid grid-cols-3 gap-2 overflow-hidden"
          style={{ backgroundColor: lightBackground, borderColor: 'rgba(154, 52, 18, 0.22)' }}
        >
          <div className="col-span-2 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-14 rounded bg-[#292524]" />
              <span className="h-2 w-8 rounded" style={{ backgroundColor: accentColor }} />
            </div>
            <div className="grid grid-cols-3 gap-1.5 flex-1">
              {[primaryColor, accentColor, '#78716C', accentColor, primaryColor, '#78716C'].map(
                (tone, idx) => (
                  <div
                    key={idx}
                    className="rounded-md bg-white border p-1 flex flex-col justify-between"
                    style={{ borderColor: 'rgba(0,0,0,0.08)' }}
                  >
                    <span className="h-1.5 w-5 rounded" style={{ backgroundColor: tone }} />
                    <span className="h-1.5 w-8 rounded bg-neutral-300" />
                  </div>
                )
              )}
            </div>
          </div>
          <div className="rounded-lg bg-white border border-black/10 p-1.5 flex flex-col justify-between">
            <div className="flex flex-col gap-1">
              <span className="h-2 w-10 rounded bg-neutral-800" />
              <span className="h-1.5 w-full rounded bg-neutral-200" />
              <span className="h-1.5 w-4/5 rounded bg-neutral-200" />
              <span className="h-1.5 w-full rounded bg-neutral-200" />
            </div>
            <span className="h-5 w-full rounded" style={{ backgroundColor: primaryColor }} />
          </div>
        </div>
      );

    case 'billing':
      return (
        <div
          className="h-36 rounded-xl border p-2.5 flex gap-2 overflow-hidden"
          style={{ backgroundColor: lightBackground, borderColor: 'rgba(19, 78, 74, 0.22)' }}
        >
          <div
            className="w-10 rounded-lg p-1.5 flex flex-col gap-1.5"
            style={{ backgroundColor: primaryColor }}
          >
            <span className="h-2 w-full rounded bg-white/80" />
            <span className="h-1.5 w-full rounded bg-white/35" />
            <span className="h-1.5 w-full rounded bg-white/35" />
            <span className="h-1.5 w-full rounded bg-white/35" />
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            <div className="grid grid-cols-3 gap-1.5">
              {[primaryColor, accentColor, '#0F766E'].map((tone, idx) => (
                <div key={idx} className="h-8 rounded-md border border-slate-200 bg-slate-50 p-1 flex flex-col justify-between">
                  <span className="h-1 w-6 rounded bg-slate-300" />
                  <span className="h-2 w-9 rounded" style={{ backgroundColor: tone }} />
                </div>
              ))}
            </div>
            <div className="flex-1 rounded-md border border-slate-200 bg-white p-1.5 flex flex-col gap-1.5">
              {[1, 2, 3].map((row) => (
                <div key={row} className="flex items-center justify-between gap-2">
                  <span className="h-1.5 w-14 rounded bg-slate-700/70" />
                  <span className="h-1.5 w-8 rounded bg-slate-300" />
                  <span
                    className="h-2.5 w-8 rounded-full"
                    style={{ backgroundColor: row === 2 ? '#DBEAFE' : '#CCFBF1' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div
          className="h-36 rounded-xl border p-3 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: lightBackground, borderColor: 'rgba(120, 96, 68, 0.18)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: primaryColor }} />
              <span className="h-2 w-16 rounded bg-black/25" />
            </div>
            <span className="h-3.5 w-10 rounded-full" style={{ backgroundColor: accentColor }} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-12 rounded-lg bg-white/90 border border-black/10 p-2 flex flex-col justify-between">
              <span className="h-2 w-12 rounded" style={{ backgroundColor: primaryColor }} />
              <span className="h-1.5 w-full rounded bg-black/15" />
            </div>
            <div className="h-12 rounded-lg bg-white/90 border border-black/10 p-2 flex flex-col justify-between">
              <span className="h-2 w-10 rounded" style={{ backgroundColor: accentColor }} />
              <span className="h-1.5 w-4/5 rounded bg-black/15" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 flex-1 rounded bg-black/10" />
            <span className="h-2 w-10 rounded" style={{ backgroundColor: primaryColor }} />
          </div>
        </div>
      );
  }
}

export default function GalleryCard({ item, onSelect }) {
  const isImplemented = item.status === 'implemented';

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className="group studio-panel studio-panel-interactive p-4 md:p-5 flex flex-col justify-between text-left cursor-pointer w-full gap-4"
    >
      <div className="flex flex-col gap-3 w-full">
        {/* CSS-generated miniature interface preview */}
        {renderMiniPreview(item)}

        {/* Badges row */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
              item.category === 'Websites'
                ? 'bg-sky-500/10 text-sky-700 border-sky-500/25 dark:text-sky-300 dark:border-sky-700/50'
                : 'bg-amber-500/10 text-amber-800 border-amber-500/25 dark:text-amber-300 dark:border-amber-700/50'
            }`}
          >
            {item.category}
          </span>

          <span
            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
              isImplemented
                ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300 dark:border-emerald-700/50'
                : 'bg-(--surface-muted) text-(--text-muted) border-(--border-color)'
            }`}
          >
            {isImplemented ? (
              <>
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Implemented
              </>
            ) : (
              <>
                <Clock className="w-3 h-3" aria-hidden="true" />
                Coming Soon
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="text-base md:text-lg font-bold text-(--text-primary) group-hover:text-[#a17a4a] dark:group-hover:text-[#dfc399] transition-colors">
            {item.name}
          </h2>
          <p className="text-xs leading-relaxed text-(--text-secondary) line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      {/* Footer metadata */}
      <div
        className="flex items-center justify-between gap-2 pt-3 border-t w-full"
        style={{ borderColor: 'var(--border-color)' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center -space-x-1" aria-label="Color palette preview">
            <span
              className="w-4 h-4 rounded-full border border-white/80 dark:border-black/60"
              style={{ backgroundColor: item.primaryColor }}
              title={`Primary ${item.primaryColor}`}
            />
            <span
              className="w-4 h-4 rounded-full border border-white/80 dark:border-black/60"
              style={{ backgroundColor: item.accentColor }}
              title={`Accent ${item.accentColor}`}
            />
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-(--text-muted)">
            <Layers className="w-3 h-3" aria-hidden="true" />
            {item.screens.length} screens
          </span>
        </div>

        <span className="text-xs font-semibold text-[#a17a4a] dark:text-[#dfc399] inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
          View Design
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

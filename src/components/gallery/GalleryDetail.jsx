import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS, getGalleryItemById } from '../../data/gallery';
import GalleryToolbar from './GalleryToolbar';
import GalleryPreview from './GalleryPreview';
import GalleryThemePanel from './GalleryThemePanel';
import GalleryCodeExport from './GalleryCodeExport';
import BrandLogo from '../branding/BrandLogo';
import DisplayAd from '../ads/DisplayAd';

export default function GalleryDetail({ sampleId, onSelectSample, onBack }) {
  const item = getGalleryItemById(sampleId);
  const currentIndex = GALLERY_ITEMS.findIndex((i) => i.id === sampleId);
  const prevItem =
    currentIndex > 0 ? GALLERY_ITEMS[currentIndex - 1] : GALLERY_ITEMS[GALLERY_ITEMS.length - 1];
  const nextItem =
    currentIndex >= 0 && currentIndex < GALLERY_ITEMS.length - 1
      ? GALLERY_ITEMS[currentIndex + 1]
      : GALLERY_ITEMS[0];

  const [device, setDevice] = useState('desktop');
  const [previewTheme, setPreviewTheme] = useState('light');
  const [activeScreen, setActiveScreen] = useState(
    () => item?.screens?.[0]?.id || ''
  );

  // Unknown gallery ID -> clean Not Found state
  if (!item) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10">
        <div className="studio-panel p-8 text-center flex flex-col items-center gap-4">
          <BrandLogo variant="icon" size="lg" />
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-(--text-primary)">Gallery Sample Not Found</h1>
            <p className="text-xs sm:text-sm text-(--text-secondary)">
              No interface template matches &ldquo;{sampleId}&rdquo;. Choose a valid design from UI Gallery.
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="btn-studio-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  const isPlanned = item.status === 'planned';
  const currentScreenObj =
    item.screens.find((s) => s.id === activeScreen) || item.screens[0];
  const currentScreenId = currentScreenObj.id;

  return (
    <div className="flex flex-col gap-5 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Detail Header */}
      <div className="studio-panel p-5 md:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
            style={{
              backgroundColor: 'var(--surface-primary)',
              borderColor: 'var(--border-color)'
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Gallery
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {onSelectSample && (
              <div className="flex items-center gap-1 mr-1">
                <button
                  type="button"
                  onClick={() => onSelectSample(prevItem.id)}
                  aria-label={`Previous sample: ${prevItem.name}`}
                  title={`Previous: ${prevItem.name}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSample(nextItem.id)}
                  aria-label={`Next sample: ${nextItem.name}`}
                  title={`Next: ${nextItem.name}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
            <span
              className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                item.category === 'Websites'
                  ? 'bg-sky-500/10 text-sky-700 border-sky-500/25 dark:text-sky-300'
                  : 'bg-amber-500/10 text-amber-800 border-amber-500/25 dark:text-amber-300'
              }`}
            >
              {item.category}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                isPlanned
                  ? 'bg-(--surface-muted) text-(--text-muted) border-(--border-color)'
                  : 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300'
              }`}
            >
              {isPlanned ? (
                <>
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  Coming Soon
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Live Interactive Sample
                </>
              )}
            </span>
          </div>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-(--text-primary)">{item.name}</h1>
          <p className="text-xs md:text-sm text-(--text-secondary) mt-1 max-w-3xl leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {isPlanned ? (
        <>
          <div className="studio-panel p-8 text-center flex flex-col items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-(--text-primary)">
              {item.name} is Planned for the Next Expansion Phase
            </h2>
            <p className="text-xs sm:text-sm text-(--text-secondary) max-w-xl leading-relaxed">
              This niche interface is scheduled in our roadmap ({item.screens.map((s) => s.label).join(', ')}).
              Below are its documented design tokens and architectural guidelines.
            </p>
          </div>
          <GalleryThemePanel item={item} />
        </>
      ) : (
        <>
          {/* Preview Toolbar: Device + Isolated Preview Theme */}
          <GalleryToolbar
            device={device}
            onDeviceChange={setDevice}
            previewTheme={previewTheme}
            onPreviewThemeChange={setPreviewTheme}
          />

          {/* Dynamic Screen Selector Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label={`${item.name} screens`}
              className="flex items-center gap-1.5 p-1.5 rounded-2xl border overflow-x-auto scrollbar-none"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              {item.screens.map((screen) => {
                const active = currentScreenId === screen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreen(screen.id)}
                    className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap cursor-pointer transition-all ${
                      active
                        ? 'btn-studio-primary'
                        : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-(--text-muted) px-1">
              {currentScreenObj.summary}
            </span>
          </div>

          {/* Centered Responsive Preview Canvas */}
          <GalleryPreview
            item={item}
            device={device}
            previewTheme={previewTheme}
            activeScreen={currentScreenId}
            onScreenChange={setActiveScreen}
          />

          {/* Theme Information Panel */}
          <GalleryThemePanel item={item} />

          {/* Code Export System */}
          <GalleryCodeExport item={item} activeScreen={currentScreenId} />

          {/* Gallery Display Ad Placement (Outside sample preview & controls) */}
          <DisplayAd slotKey="gallery" />
        </>
      )}
    </div>
  );
}

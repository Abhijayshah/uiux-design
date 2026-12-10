import { useMemo, useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/gallery';
import GalleryCard from './GalleryCard';
import GalleryDetail from './GalleryDetail';
import BrandLogo from '../branding/BrandLogo';
import DisplayAd from '../ads/DisplayAd';

export default function Gallery({ selectedSampleId, onSelectSample, onBackToGallery }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(
    () => ({
      All: GALLERY_ITEMS.length,
      Websites: GALLERY_ITEMS.filter((i) => i.category === 'Websites').length,
      Software: GALLERY_ITEMS.filter((i) => i.category === 'Software').length
    }),
    []
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [categoryFilter, searchQuery]);

  if (selectedSampleId) {
    return (
      <GalleryDetail
        key={selectedSampleId}
        sampleId={selectedSampleId}
        onSelectSample={onSelectSample}
        onBack={onBackToGallery}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Gallery Header */}
      <section aria-labelledby="gallery-heading" className="studio-panel p-6 md:p-8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full blur-3xl opacity-25 bg-linear-to-br from-fuchsia-500 via-violet-500 to-indigo-500"
        />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit border bg-fuchsia-500/10 text-fuchsia-700 border-fuchsia-500/25 dark:text-fuchsia-300 dark:border-fuchsia-500/35">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Curated Interface Showcase
            </span>
            <h1 id="gallery-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-(--text-primary)">
              <span className="studio-gradient-text">UI Gallery</span> &amp; Live Product Blueprints
            </h1>
            <p className="text-sm md:text-base text-(--text-secondary) leading-relaxed">
              Explore real-world website and software interface designs. Discover layouts,
              interactions, design tokens, and reusable code.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className="px-3.5 py-2.5 rounded-xl border text-xs"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              <span className="font-bold text-base text-emerald-600 dark:text-emerald-400 mr-1.5">
                {GALLERY_ITEMS.filter((i) => i.status === 'implemented').length}
              </span>
              <span className="text-(--text-secondary)">Live Samples</span>
            </div>
            <div
              className="px-3.5 py-2.5 rounded-xl border text-xs"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              <span className="font-bold text-base text-(--text-primary) mr-1.5">
                {GALLERY_ITEMS.reduce((sum, i) => sum + i.screens.length, 0)}
              </span>
              <span className="text-(--text-secondary)">Interactive Screens</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="flex gap-1 p-1 rounded-xl border overflow-x-auto scrollbar-none"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          {['All', 'Websites', 'Software'].map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl cursor-pointer whitespace-nowrap transition-all ${
                  active
                    ? 'btn-studio-primary'
                    : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 rounded-full font-mono ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-(--surface-muted) text-(--text-muted)'
                  }`}
                >
                  {counts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search UI Gallery samples"
            placeholder="Search by name, niche, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) setSearchQuery('');
            }}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border text-sm text-(--text-primary) placeholder:text-(--text-muted)"
            style={{
              backgroundColor: 'var(--surface-primary)',
              borderColor: 'var(--border-color)'
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-(--text-muted) hover:text-(--text-primary) cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Gallery Display Ad Placement (Between Filters and Gallery Grid, never inside samples) */}
      <DisplayAd slotKey="gallery" />

      {/* Gallery Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} onSelect={onSelectSample} />
          ))}
        </div>
      ) : (
        <div className="studio-panel p-12 text-center flex flex-col items-center gap-3">
          <BrandLogo variant="icon" size="lg" />
          <h2 className="text-base font-semibold text-(--text-primary)">No gallery samples match</h2>
          <p className="text-xs text-(--text-muted)">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setSearchQuery('');
            }}
            className="btn-studio-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

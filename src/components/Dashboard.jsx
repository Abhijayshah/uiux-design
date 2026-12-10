import { useMemo, useState } from 'react';
import {
  Search,
  Sparkles,
  Compass,
  ArrowUpRight,
  X,
  Laptop,
  Sliders,
  Layers,
  PanelsTopLeft
} from 'lucide-react';
import { UI_STYLES, UX_TYPES } from '../data/designSystems';

export { UI_STYLES, UX_TYPES };

export default function Dashboard({ onSelectCard, onQuickNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const allItems = useMemo(
    () => [
      ...UI_STYLES.map((item) => ({ ...item, category: 'ui' })),
      ...UX_TYPES.map((item) => ({ ...item, category: 'ux' }))
    ],
    []
  );

  const tabCounts = useMemo(
    () => ({
      all: allItems.length,
      ui: UI_STYLES.length,
      ux: UX_TYPES.length,
      trend: allItems.filter((item) => item.trend).length
    }),
    [allItems]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'ui' && item.category === 'ui') ||
        (activeTab === 'ux' && item.category === 'ux') ||
        (activeTab === 'trend' && item.trend);

      if (!matchesTab) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.features.some((f) => f.toLowerCase().includes(query)) ||
        (item.examples && item.examples.toLowerCase().includes(query)) ||
        (item.goal && item.goal.toLowerCase().includes(query))
      );
    });
  }, [allItems, activeTab, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveTab('all');
  };

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Hero Banner */}
      <section
        aria-labelledby="hero-heading"
        className="studio-panel p-6 md:p-8 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25 bg-linear-to-br from-[#dfc399] to-[#a17a4a]"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a17a4a] dark:text-[#dfc399]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive UI/UX Experimentation Platform</span>
            </div>

            <h1
              id="hero-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight text-(--text-primary)"
            >
              Explore Design Systems, UX Paradigms &amp; Live Tokens
            </h1>

            <p className="text-sm md:text-base leading-relaxed text-(--text-secondary)">
              Compare {UI_STYLES.length} visual interface aesthetics and {UX_TYPES.length} functional UX
              disciplines. Launch any card into the interactive sandbox, inspect accessibility contrast,
              or export production-ready CSS and Tailwind classes.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onQuickNavigate?.('gallery')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#c5a880] hover:bg-[#b89a70] text-[#171412] transition-colors cursor-pointer shadow-xs"
              >
                <PanelsTopLeft className="w-4 h-4" aria-hidden="true" />
                Explore UI Gallery
              </button>
              <button
                type="button"
                onClick={() => onQuickNavigate?.('ui-playground')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <Laptop className="w-4 h-4 text-[#a17a4a] dark:text-[#dfc399]" aria-hidden="true" />
                Open UI Sandbox
              </button>
              <button
                type="button"
                onClick={() => onQuickNavigate?.('ux-simulators')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <Compass className="w-4 h-4 text-[#a17a4a] dark:text-[#dfc399]" aria-hidden="true" />
                Run UX Simulators
              </button>
              <button
                type="button"
                onClick={() => onQuickNavigate?.('code-builder')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-(--text-primary) hover:bg-(--surface-muted)"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <Sliders className="w-4 h-4 text-[#a17a4a] dark:text-[#dfc399]" aria-hidden="true" />
                Code Builder
              </button>
            </div>
          </div>

          {/* Compact Platform Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            {[
              { label: 'UI Aesthetics', value: UI_STYLES.length, sub: 'Live in Sandbox' },
              { label: 'UX Paradigms', value: UX_TYPES.length, sub: 'Guided Labs' },
              { label: 'UI Gallery', value: '10', sub: 'Niche Templates' },
              { label: 'Code Export', value: 'CSS + TW', sub: 'Live Builders' }
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-xl border min-w-[130px]"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)'
                }}
              >
                <div className="text-lg md:text-xl font-bold text-(--text-primary)">{stat.value}</div>
                <div className="text-xs font-medium text-(--text-secondary)">{stat.label}</div>
                <div className="text-[10px] text-(--text-muted) mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search Bar */}
      <section aria-label="Directory Filters" className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div
          role="tablist"
          aria-label="Category filter"
          className="flex gap-1 p-1 rounded-xl border overflow-x-auto scrollbar-none"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          {[
            { id: 'all', label: 'All Systems', count: tabCounts.all },
            { id: 'ui', label: 'UI Aesthetics', count: tabCounts.ui },
            { id: 'ux', label: 'UX Principles', count: tabCounts.ux },
            { id: 'trend', label: '2026 Trends', count: tabCounts.trend }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#c5a880] text-[#171412] font-semibold shadow-xs'
                    : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive
                      ? 'bg-[#171412]/15 text-[#171412]'
                      : 'bg-(--surface-muted) text-(--text-muted)'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted) pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search UI styles and UX principles"
            placeholder="Search styles, features, goals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) {
                setSearchQuery('');
              }
            }}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors"
            style={{
              backgroundColor: 'var(--surface-primary)',
              borderColor: 'var(--border-color)'
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-(--text-muted) hover:text-(--text-primary) cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* Active Result Summary */}
      <div className="flex items-center justify-between text-xs text-(--text-muted) px-0.5">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
          Showing <strong className="text-(--text-primary)">{filteredItems.length}</strong> of{' '}
          {allItems.length} items
        </span>
        {(searchQuery || activeTab !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#a17a4a] dark:text-[#dfc399] hover:underline font-medium cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Bento Directory Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {filteredItems.map((item) => {
            const isUI = item.category === 'ui';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCard(item)}
                className="group studio-panel studio-panel-interactive p-5 flex flex-col justify-between text-left cursor-pointer min-h-[196px] w-full"
              >
                <div className="flex flex-col gap-2.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isUI
                            ? 'bg-[#a17a4a]/10 text-[#8a6539] border-[#a17a4a]/25 dark:bg-[#2a221b] dark:text-[#dfc399] dark:border-[#483726]'
                            : 'bg-teal-600/10 text-teal-700 border-teal-600/25 dark:bg-[#142624] dark:text-teal-300 dark:border-teal-800/60'
                        }`}
                      >
                        {isUI ? 'UI Style' : 'UX Paradigm'}
                      </span>

                      {item.trend && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-300 dark:border-amber-700/40">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          2026 Trend
                        </span>
                      )}
                    </div>

                    {/* Visual Swatch for UI styles */}
                    {isUI && item.swatch && (
                      <span
                        aria-hidden="true"
                        className="w-6 h-6 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: item.swatch.bg,
                          borderColor: item.swatch.border
                        }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: item.swatch.accent }}
                        />
                      </span>
                    )}
                  </div>

                  <h2 className="text-base md:text-lg font-bold text-(--text-primary) group-hover:text-[#a17a4a] dark:group-hover:text-[#dfc399] transition-colors mt-1">
                    {item.name}
                  </h2>

                  <p className="text-xs leading-relaxed text-(--text-secondary) line-clamp-2">
                    {item.desc}
                  </p>

                  <p className="text-[11px] text-(--text-muted) line-clamp-1">
                    <span className="font-semibold text-(--text-secondary)">
                      {isUI ? 'Examples: ' : 'Goal: '}
                    </span>
                    {isUI ? item.examples : item.goal}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between gap-2 mt-4 pt-3 border-t w-full"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <div className="flex flex-wrap gap-1.5 overflow-hidden">
                    {item.features.slice(0, 2).map((feat) => (
                      <span
                        key={feat}
                        className="text-[10px] px-2 py-0.5 rounded-md border text-(--text-muted)"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--border-color)'
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold text-[#a17a4a] dark:text-[#dfc399] inline-flex items-center gap-0.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
                    {isUI ? 'Open Sandbox' : 'Open Lab'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="studio-panel text-center py-14 px-6 flex flex-col items-center gap-3">
          <Compass className="w-8 h-8 text-(--text-muted)" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-(--text-primary)">No matching systems found</h2>
            <p className="text-xs text-(--text-muted) max-w-md">
              No UI aesthetics or UX principles matched &ldquo;{searchQuery}&rdquo; in this category.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#c5a880] text-[#171412] hover:bg-[#b89a70] transition-colors cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}

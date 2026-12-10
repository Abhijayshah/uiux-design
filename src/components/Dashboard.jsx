import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  Compass,
  ArrowUpRight,
  X,
  Laptop,
  Sliders,
  Layers,
  PanelsTopLeft,
  Palette,
  Flame,
  Clock
} from 'lucide-react';
import { UI_STYLES, UX_TYPES } from '../data/designSystems';
import BrandLogo from './branding/BrandLogo';
import DisplayAd from './ads/DisplayAd';

export { UI_STYLES, UX_TYPES };

export default function Dashboard({
  onSelectCard,
  onQuickNavigate,
  onOpenGallerySample,
  onOpenUIStyle,
  onOpenUXSimulator
}) {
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

  const featuredTools = [
    {
      id: 'gallery',
      title: 'UI Gallery',
      tag: '10 Live Niches',
      desc: 'Explore full multi-screen interfaces across Healthcare, POS, SaaS Billing, Storefronts & LMS.',
      icon: PanelsTopLeft,
      badge: 'bg-fuchsia-500/12 text-fuchsia-600 dark:text-fuchsia-300',
      action: () => onQuickNavigate?.('gallery')
    },
    {
      id: 'ui-playground',
      title: 'UI Sandbox',
      tag: '14 Design Systems',
      desc: 'Switch Glassmorphism, Claymorphism, Brutalism, 3D UI & AI SaaS live across 4 mockup screens.',
      icon: Laptop,
      badge: 'bg-violet-500/12 text-violet-600 dark:text-violet-300',
      action: () => onQuickNavigate?.('ui-playground')
    },
    {
      id: 'ux-simulators',
      title: 'UX Simulators',
      tag: '3 Interactive Labs',
      desc: 'Test IA route hierarchies, WCAG 2.1 AA/AAA color contrast ratios & simulated AI chat flows.',
      icon: Compass,
      badge: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-300',
      action: () => onQuickNavigate?.('ux-simulators')
    },
    {
      id: 'code-builder',
      title: 'Code Builder',
      tag: 'CSS + Tailwind v4',
      desc: 'Tune radius, blur, elevation & glow sliders while exporting live Tailwind & CSS code.',
      icon: Sliders,
      badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300',
      action: () => onQuickNavigate?.('code-builder')
    }
  ];

  const popularShortcuts = [
    {
      label: 'Billing Software UI',
      meta: 'UI Gallery · GST SaaS',
      onClick: () => onOpenGallerySample?.('billing')
    },
    {
      label: 'Restaurant POS Terminal',
      meta: 'UI Gallery · Touch POS',
      onClick: () => onOpenGallerySample?.('restaurant-pos')
    },
    {
      label: 'Glassmorphism Sandbox',
      meta: 'UI Sandbox · 2026 Trend',
      onClick: () => onOpenUIStyle?.('glass')
    },
    {
      label: 'WCAG Contrast Checker',
      meta: 'UX Simulators · A11y',
      onClick: () => onOpenUXSimulator?.('accessibility', 'Accessibility UX')
    }
  ];

  const recentAdditions = [
    {
      label: 'Online Store & Learning LMS',
      meta: 'New in UI Gallery',
      onClick: () => onOpenGallerySample?.('online-store')
    },
    {
      label: 'AI SaaS & 3D UI Presets',
      meta: 'New in UI Sandbox',
      onClick: () => onOpenUIStyle?.('ai-saas')
    },
    {
      label: 'Pharmacy Batch Inventory',
      meta: 'New Software Blueprint',
      onClick: () => onOpenGallerySample?.('pharmacy-inventory')
    }
  ];

  return (
    <div className="flex flex-col gap-6 py-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Hero Banner */}
      <section
        aria-labelledby="hero-heading"
        className="studio-panel p-6 md:p-8 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full blur-3xl opacity-30 bg-linear-to-br from-indigo-500 via-violet-500 to-pink-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full blur-3xl opacity-20 bg-linear-to-tr from-cyan-400 to-emerald-400"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="flex flex-col gap-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit border bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:text-indigo-300 dark:border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-500" aria-hidden="true" />
              <span>UI/UX Studio Labs &mdash; Interactive Online Toolkit</span>
            </div>

            <h1
              id="hero-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.15] text-(--text-primary)"
            >
              <span className="studio-gradient-text">Explore. Experiment.</span> Design. Build.
            </h1>

            <p className="text-sm md:text-base leading-relaxed text-(--text-secondary)">
              A practical toolkit for exploring UI design systems, testing UX principles, and
              generating reusable frontend code.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onQuickNavigate?.('gallery')}
                className="btn-studio-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                  <PanelsTopLeft className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                </span>
                <span>Explore UI Gallery</span>
              </button>

              <button
                type="button"
                onClick={() => onQuickNavigate?.('ui-playground')}
                className="btn-studio-secondary inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-violet-500/12 text-violet-600 dark:text-violet-300 flex items-center justify-center">
                  <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Open UI Sandbox</span>
              </button>

              <button
                type="button"
                onClick={() => onQuickNavigate?.('ux-simulators')}
                className="btn-studio-secondary inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 flex items-center justify-center">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Try UX Simulators</span>
              </button>

              <button
                type="button"
                onClick={() => onQuickNavigate?.('code-builder')}
                className="btn-studio-secondary inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <span className="w-6 h-6 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                  <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Start Code Builder</span>
              </button>
            </div>
          </div>

          {/* Colorful Platform Metric Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            {[
              {
                label: 'UI Aesthetics',
                value: UI_STYLES.length,
                sub: 'Live in Sandbox',
                icon: Palette,
                badge: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-300',
                bar: 'bg-linear-to-r from-indigo-500 to-violet-500'
              },
              {
                label: 'UX Paradigms',
                value: UX_TYPES.length,
                sub: 'Guided Labs',
                icon: Compass,
                badge: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-300',
                bar: 'bg-linear-to-r from-cyan-500 to-teal-500'
              },
              {
                label: 'UI Gallery',
                value: '10',
                sub: '30 Live Screens',
                icon: PanelsTopLeft,
                badge: 'bg-fuchsia-500/12 text-fuchsia-600 dark:text-fuchsia-300',
                bar: 'bg-linear-to-r from-fuchsia-500 to-rose-500'
              },
              {
                label: 'Code Export',
                value: 'CSS + TW',
                sub: 'Tailwind v4 Ready',
                icon: Sliders,
                badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300',
                bar: 'bg-linear-to-r from-emerald-500 to-teal-500'
              }
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-2xl border min-w-[140px] relative overflow-hidden"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 ${stat.bar}`} />
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="text-lg md:text-xl font-extrabold text-(--text-primary)">
                      {stat.value}
                    </div>
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${stat.badge}`}>
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-(--text-primary)">{stat.label}</div>
                  <div className="text-[11px] text-(--text-muted) mt-0.5">{stat.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Homepage Display Ad Placement (Below Hero) */}
      <DisplayAd slotKey="homepage" />

      {/* Toolkit Discovery: Featured, Popular & Recently Added Tools */}
      <section aria-label="Toolkit Discovery" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base md:text-lg font-bold text-(--text-primary) flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            Featured Studio Tools
          </h2>
          <span className="text-xs text-(--text-muted) hidden sm:inline">
            Launch any workspace directly
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.button
                key={tool.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={tool.action}
                className="studio-panel p-4 flex flex-col justify-between text-left cursor-pointer gap-3"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${tool.badge}`}>
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-(--surface-muted) text-(--text-secondary)">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-(--text-primary)">{tool.title}</h3>
                  <p className="text-xs text-(--text-secondary) leading-relaxed">{tool.desc}</p>
                </div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1">
                  Launch Tool <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Popular Tools */}
          <div className="studio-panel p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <Flame className="w-4 h-4" aria-hidden="true" />
              Popular Tools &amp; Presets
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {popularShortcuts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className="p-2.5 rounded-xl border text-left cursor-pointer transition-colors hover:bg-(--surface-muted) flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-(--text-primary) truncate">
                      {item.label}
                    </div>
                    <div className="text-[10px] text-(--text-muted) truncate">{item.meta}</div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* Recently Added Tools */}
          <div className="studio-panel p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Recently Added to Platform
            </div>
            <div className="grid grid-cols-1 gap-2">
              {recentAdditions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className="p-2.5 rounded-xl border text-left cursor-pointer transition-colors hover:bg-(--surface-muted) flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 shrink-0">
                      New
                    </span>
                    <span className="text-xs font-semibold text-(--text-primary) truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-(--text-muted) shrink-0">{item.meta}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Display Ad Placement (Between Discovery & Directory Sections) */}
      <DisplayAd slotKey="dashboard" />

      {/* Filter Tabs & Search Bar */}
      <section aria-label="Directory Filters" className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div
          role="tablist"
          aria-label="Category filter"
          className="flex gap-1 p-1.5 rounded-2xl border overflow-x-auto scrollbar-none shadow-xs"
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
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'btn-studio-primary'
                    : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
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
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500 pointer-events-none"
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
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border text-sm text-(--text-primary) placeholder:text-(--text-muted) shadow-xs transition-colors"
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
          <Layers className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
          Showing <strong className="text-(--text-primary)">{filteredItems.length}</strong> of{' '}
          {allItems.length} directory entries
        </span>
        {(searchQuery || activeTab !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold cursor-pointer"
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
                className="group studio-panel studio-panel-interactive p-5 flex flex-col justify-between text-left cursor-pointer min-h-[202px] w-full relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-0.5 opacity-80 ${
                    isUI
                      ? 'bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500'
                      : 'bg-linear-to-r from-cyan-500 to-emerald-500'
                  }`}
                />

                <div className="flex flex-col gap-2.5 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isUI
                            ? 'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:text-indigo-300 dark:border-indigo-500/35'
                            : 'bg-cyan-500/10 text-cyan-700 border-cyan-500/25 dark:text-cyan-300 dark:border-cyan-500/35'
                        }`}
                      >
                        {isUI ? 'UI Style' : 'UX Paradigm'}
                      </span>

                      {item.trend && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border bg-fuchsia-500/10 text-fuchsia-700 border-fuchsia-500/25 dark:text-fuchsia-300 dark:border-fuchsia-500/35">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          2026 Trend
                        </span>
                      )}
                    </div>

                    {isUI && item.swatch ? (
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 shadow-xs"
                        style={{
                          backgroundColor: item.swatch.bg,
                          borderColor: item.swatch.border
                        }}
                      >
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.swatch.accent }}
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-lg bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 flex items-center justify-center shrink-0"
                      >
                        <Compass className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <h2 className="text-base md:text-lg font-bold text-(--text-primary) group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mt-0.5">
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
                        className="text-[10px] px-2 py-0.5 rounded-md border text-(--text-secondary)"
                        style={{
                          backgroundColor: 'var(--surface-muted)',
                          borderColor: 'var(--border-color)'
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`text-[11px] font-bold inline-flex items-center gap-0.5 shrink-0 group-hover:translate-x-0.5 transition-transform ${
                      isUI
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : 'text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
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
          <BrandLogo variant="icon" size="lg" />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-(--text-primary)">No matching systems found</h2>
            <p className="text-xs text-(--text-muted) max-w-md">
              No UI aesthetics or UX principles matched &ldquo;{searchQuery}&rdquo; in this category.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-studio-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}

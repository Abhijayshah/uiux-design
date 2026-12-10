import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LayoutGrid, Sliders, Laptop, Compass, Sun, Moon, PanelsTopLeft, Loader2 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import BrandLogo from './components/branding/BrandLogo';
import DisplayAd from './components/ads/DisplayAd';

const UIPlayground = lazy(() => import('./components/UIPlayground'));
const UXSimulators = lazy(() => import('./components/UXSimulators'));
const CodeBuilder = lazy(() => import('./components/CodeBuilder'));
const Gallery = lazy(() => import('./components/gallery/Gallery'));

const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Directory',
    mobileLabel: 'Directory',
    icon: LayoutGrid,
    iconTint: 'text-indigo-600 dark:text-indigo-400'
  },
  {
    id: 'gallery',
    label: 'UI Gallery',
    mobileLabel: 'Gallery',
    icon: PanelsTopLeft,
    iconTint: 'text-fuchsia-600 dark:text-fuchsia-400'
  },
  {
    id: 'ui-playground',
    label: 'UI Sandbox',
    mobileLabel: 'Sandbox',
    icon: Laptop,
    iconTint: 'text-violet-600 dark:text-violet-400'
  },
  {
    id: 'ux-simulators',
    label: 'UX Simulators',
    mobileLabel: 'UX Labs',
    icon: Compass,
    iconTint: 'text-cyan-600 dark:text-cyan-400'
  },
  {
    id: 'code-builder',
    label: 'Code Builder',
    mobileLabel: 'Code',
    icon: Sliders,
    iconTint: 'text-emerald-600 dark:text-emerald-400'
  }
];

function parseHashRoute(hash) {
  const normalized = (hash || '').replace(/^#/, '');
  if (normalized === '/gallery' || normalized === '/gallery/') {
    return { view: 'gallery', sampleId: null };
  }
  if (normalized.startsWith('/gallery/')) {
    const rawId = normalized.slice('/gallery/'.length).replace(/\/+$/, '');
    return { view: 'gallery', sampleId: rawId ? decodeURIComponent(rawId) : null };
  }
  return { view: 'dashboard', sampleId: null };
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseHashRoute(window.location.hash)
      : { view: 'dashboard', sampleId: null };

  const [currentView, setCurrentView] = useState(initialRoute.view);
  const [gallerySampleId, setGallerySampleId] = useState(initialRoute.sampleId);
  const [selectedUIStyle, setSelectedUIStyle] = useState('glass');
  const [selectedUXContext, setSelectedUXContext] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const syncFromHash = (event) => {
      if (event?.type === 'popstate' && event.state?.view) {
        setCurrentView(event.state.view);
        setGallerySampleId(null);
        return;
      }
      const next = parseHashRoute(window.location.hash);
      setCurrentView(next.view);
      setGallerySampleId(next.sampleId);
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCard = (item) => {
    if (item.category === 'ui') {
      setSelectedUIStyle(item.id);
      handleNavigate('ui-playground');
      return;
    }

    setSelectedUXContext({
      id: item.id,
      name: item.name,
      goal: item.goal,
      simulatorTab: item.simulatorTab || 'ia'
    });
    handleNavigate('ux-simulators');
  };

  const handleNavigate = (viewId) => {
    if (viewId === 'gallery') {
      if (window.location.hash !== '#/gallery') {
        window.location.hash = '#/gallery';
      } else {
        setCurrentView('gallery');
        setGallerySampleId(null);
      }
      scrollToTop();
      return;
    }

    if (viewId === 'dashboard') {
      if (window.location.hash && window.location.hash !== '#/') {
        window.location.hash = '#/';
      } else {
        setCurrentView('dashboard');
        setGallerySampleId(null);
      }
      scrollToTop();
      return;
    }

    if (window.location.hash.startsWith('#/gallery')) {
      window.history.pushState({ view: viewId }, '', '#/');
    } else {
      window.history.pushState({ view: viewId }, '', window.location.hash || '#/');
    }
    setCurrentView(viewId);
    setGallerySampleId(null);
    scrollToTop();
  };

  const handleSelectGallerySample = (sampleId) => {
    window.location.hash = `#/gallery/${encodeURIComponent(sampleId)}`;
    scrollToTop();
  };

  const handleBackToGallery = () => {
    window.location.hash = '#/gallery';
    scrollToTop();
  };

  const handleOpenUXSimulator = (simulatorTab, label) => {
    setSelectedUXContext({
      id: `quick-${simulatorTab}`,
      name: label,
      goal: 'Interactive UX verification lab launched from Dashboard discovery.',
      simulatorTab
    });
    handleNavigate('ux-simulators');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col font-sans antialiased studio-shell-bg transition-colors duration-200 ${
          theme === 'light' ? 'light-theme' : 'dark-theme'
        }`}
        style={{ color: 'var(--text-primary)' }}
      >
        {/* Global Navigation Header */}
        <header
          className="sticky top-0 z-50 backdrop-blur-md border-b px-4 md:px-8 py-3 transition-colors"
          style={{
            backgroundColor: 'var(--header-bg)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="text-left cursor-pointer rounded-xl pr-2 py-0.5 transition-transform hover:scale-[1.01]"
              aria-label="Go to UI/UX Studio Labs Directory"
            >
              <BrandLogo variant="horizontal" size="md" subtitle="VIT Bhopal University" />
            </button>

            {/* Animated Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-1 p-1 rounded-2xl border shadow-xs"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-color)'
              }}
            >
              {NAV_ITEMS.map((tab) => {
                const Icon = tab.icon;
                const isActive = currentView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigate(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex items-center gap-2 px-3.5 py-2 text-xs lg:text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl btn-studio-primary"
                        aria-hidden="true"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-4 h-4 shrink-0 ${isActive ? 'text-white' : tab.iconTint}`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Theme Toggle & Developer Profile */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                aria-pressed={theme === 'dark'}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="btn-studio-secondary h-9 px-3 rounded-xl cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                    <span className="hidden lg:inline">Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span className="hidden lg:inline">Light</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <div className="hidden sm:flex flex-col text-right leading-tight">
                  <span className="text-xs font-bold text-(--text-primary)">AbhijayShah</span>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-mono font-medium">
                    VIT Bhopal University
                  </span>
                </div>
                <div
                  className="w-9 h-9 rounded-full bg-linear-to-tr from-indigo-600 via-violet-600 to-cyan-500 p-[2px] shadow-sm"
                  aria-label="Developer avatar AS"
                >
                  <div
                    className="w-full h-full rounded-full flex items-center justify-center font-bold text-xs text-indigo-600 dark:text-indigo-300"
                    style={{ backgroundColor: 'var(--surface-primary)' }}
                  >
                    AS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 pb-24 md:pb-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              <Suspense
                fallback={
                  <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 flex flex-col items-center justify-center gap-3 text-xs text-(--text-muted)">
                    <Loader2 className="w-6 h-6 animate-spin text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>Loading studio module...</span>
                  </div>
                }
              >
                {currentView === 'dashboard' && (
                  <Dashboard
                    onSelectCard={handleSelectCard}
                    onQuickNavigate={handleNavigate}
                    onOpenGallerySample={handleSelectGallerySample}
                    onOpenUIStyle={(styleId) => {
                      setSelectedUIStyle(styleId);
                      handleNavigate('ui-playground');
                    }}
                    onOpenUXSimulator={handleOpenUXSimulator}
                    theme={theme}
                  />
                )}
                {currentView === 'gallery' && (
                  <Gallery
                    selectedSampleId={gallerySampleId}
                    onSelectSample={handleSelectGallerySample}
                    onBackToGallery={handleBackToGallery}
                  />
                )}
                {currentView === 'ui-playground' && (
                  <UIPlayground
                    selectedStyle={selectedUIStyle}
                    onSelectStyle={setSelectedUIStyle}
                    theme={theme}
                  />
                )}
                {currentView === 'ux-simulators' && (
                  <UXSimulators
                    key={selectedUXContext?.id || 'default'}
                    initialSimulator={selectedUXContext?.simulatorTab || 'ia'}
                    selectedUXContext={selectedUXContext}
                    onClearContext={() => setSelectedUXContext(null)}
                    theme={theme}
                  />
                )}
                {currentView === 'code-builder' && <CodeBuilder theme={theme} />}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Optional Pre-Footer Display Ad Placement */}
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 mb-4">
          <DisplayAd slotKey="footer" />
        </div>

        {/* Global Footer */}
        <footer
          className="border-t py-6 px-4 md:px-8 mb-16 md:mb-0"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--surface-primary)'
          }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-(--text-muted)">
            <div className="flex items-center gap-3">
              <BrandLogo variant="horizontal" size="sm" subtitle="Design & Code Toolkit" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
              <span className="font-semibold text-(--text-primary)">AbhijayShah</span>
              <span aria-hidden="true">&middot;</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                VIT Bhopal University
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>&copy; 2026</span>
            </div>
          </div>
        </footer>

        {/* Bottom Sticky Mobile Navigation */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden fixed bottom-3 left-3 right-3 z-50 glass-container px-1.5 py-1.5 rounded-2xl grid grid-cols-5 gap-1"
        >
          {NAV_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl gap-0.5 cursor-pointer transition-all ${
                  isActive
                    ? 'btn-studio-primary font-semibold'
                    : 'text-(--text-muted) hover:text-(--text-primary)'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-white' : tab.iconTint}`}
                  aria-hidden="true"
                />
                <span className="text-[10px] tracking-tight">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </MotionConfig>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LayoutGrid, Sliders, Laptop, Compass, Sun, Moon, PanelsTopLeft } from 'lucide-react';
import Dashboard from './components/Dashboard';
import UIPlayground from './components/UIPlayground';
import UXSimulators from './components/UXSimulators';
import CodeBuilder from './components/CodeBuilder';
import Gallery from './components/gallery/Gallery';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Directory', mobileLabel: 'Directory', icon: LayoutGrid },
  { id: 'gallery', label: 'UI Gallery', mobileLabel: 'Gallery', icon: PanelsTopLeft },
  { id: 'ui-playground', label: 'UI Sandbox', mobileLabel: 'Sandbox', icon: Laptop },
  { id: 'ux-simulators', label: 'UX Simulators', mobileLabel: 'UX Labs', icon: Compass },
  { id: 'code-builder', label: 'Code Builder', mobileLabel: 'Code', icon: Sliders }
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

    // Non-gallery tool views keep clean #/ hash while preserving Back history from #/gallery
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

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-200 ${
          theme === 'light' ? 'light-theme' : 'dark-theme'
        }`}
        style={{
          backgroundColor: 'var(--bg-color)',
          color: 'var(--text-primary)'
        }}
      >
        {/* Global Navigation Header */}
        <header
          className="sticky top-0 z-50 backdrop-blur-md border-b px-4 md:px-8 py-3.5 transition-colors"
          style={{
            backgroundColor: 'var(--header-bg)',
            borderColor: 'var(--border-color)'
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Logo Branding */}
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer rounded-xl pr-2 py-0.5 transition-opacity hover:opacity-90"
              aria-label="Go to UI/UX Studio Labs Directory"
            >
              <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-[#a17a4a] to-[#dfc399] flex items-center justify-center text-[#171412] font-bold text-sm shadow-sm">
                Ω
              </div>
              <div>
                <span className="font-bold text-sm md:text-base tracking-tight block leading-tight text-(--text-primary)">
                  UI/UX Studio Labs
                </span>
                <span className="text-[10px] text-[#a17a4a] dark:text-[#dfc399] block uppercase tracking-widest font-semibold">
                  Chandigarh University
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 p-1 rounded-xl border"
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
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#c5a880] text-[#171412] shadow-xs font-semibold'
                        : 'text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--surface-muted)'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Controls & Profile */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                aria-pressed={theme === 'dark'}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="h-9 px-2.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--surface-primary)',
                  borderColor: 'var(--border-color)',
                  color: theme === 'light' ? '#a17a4a' : '#dfc399'
                }}
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden lg:inline text-(--text-secondary)">Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden lg:inline text-(--text-secondary)">Light</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 pl-1">
                <div className="hidden sm:flex flex-col text-right leading-tight">
                  <span className="text-xs font-semibold text-(--text-primary)">Aman Kumar</span>
                  <span className="text-[10px] text-[#a17a4a] dark:text-[#dfc399] font-mono">21BCS11812</span>
                </div>
                <div
                  className="w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs text-[#a17a4a] dark:text-[#dfc399]"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
                    borderColor: 'var(--border-color)'
                  }}
                  aria-label="Developer avatar AK"
                >
                  AK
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
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              {currentView === 'dashboard' && (
                <Dashboard
                  onSelectCard={handleSelectCard}
                  onQuickNavigate={handleNavigate}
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
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        <footer
          className="border-t py-6 px-4 md:px-8 mb-16 md:mb-0"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'var(--surface-primary)'
          }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-(--text-muted)">
            <p>&copy; 2026 UI/UX Studio Labs &mdash; Interactive Design &amp; Prototyping Workbench.</p>
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
              <span className="text-(--text-secondary)">Aman Kumar</span>
              <span aria-hidden="true">&middot;</span>
              <span className="text-[#a17a4a] dark:text-[#dfc399]">21BCS11812</span>
              <span aria-hidden="true">&middot;</span>
              <span>Chandigarh University</span>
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
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl gap-0.5 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#c5a880]/20 text-[#a17a4a] dark:text-[#dfc399] font-semibold'
                    : 'text-(--text-muted) hover:text-(--text-primary)'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span className="text-[10px] tracking-tight">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </MotionConfig>
  );
}

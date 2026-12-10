import { Component, Suspense } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';

class GalleryErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Failed to render gallery sample.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center flex flex-col items-center gap-3">
          <AlertCircle className="w-7 h-7 text-red-500" aria-hidden="true" />
          <p className="text-sm font-semibold text-(--text-primary)">
            Unable to load sample interface
          </p>
          <p className="text-xs text-(--text-muted)">{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const DEVICE_WIDTHS = {
  desktop: 'max-w-full',
  tablet: 'max-w-[768px]',
  mobile: 'max-w-[375px]'
};

export default function GalleryPreview({
  item,
  device,
  previewTheme,
  activeScreen,
  onScreenChange
}) {
  const SampleComponent = item.component;
  const widthClass = DEVICE_WIDTHS[device] || DEVICE_WIDTHS.desktop;

  return (
    <div
      className="rounded-3xl border p-3 sm:p-5 flex justify-center overflow-x-hidden"
      style={{
        backgroundColor: 'var(--surface-muted)',
        borderColor: 'var(--border-color)'
      }}
    >
      <div
        className={`w-full ${widthClass} mx-auto transition-all duration-200 rounded-2xl border shadow-md overflow-hidden`}
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor:
            previewTheme === 'dark' ? item.darkBackground : item.lightBackground
        }}
      >
        <div className="max-h-[760px] overflow-y-auto overflow-x-hidden">
          <GalleryErrorBoundary key={item.id}>
            <Suspense
              fallback={
                <div className="min-h-[340px] flex flex-col items-center justify-center gap-2 text-xs text-(--text-muted)">
                  <Loader2 className="w-5 h-5 animate-spin text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>Loading {item.name} module...</span>
                </div>
              }
            >
              <SampleComponent
                activeScreen={activeScreen}
                onScreenChange={onScreenChange}
                previewTheme={previewTheme}
                device={device}
              />
            </Suspense>
          </GalleryErrorBoundary>
        </div>
      </div>
    </div>
  );
}

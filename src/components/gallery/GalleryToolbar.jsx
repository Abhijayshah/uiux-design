import { Monitor, Tablet, Smartphone, Sun, Moon } from 'lucide-react';

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'mobile', label: 'Mobile', icon: Smartphone }
];

export default function GalleryToolbar({
  device,
  onDeviceChange,
  previewTheme,
  onPreviewThemeChange
}) {
  return (
    <div className="studio-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Device Width Switcher */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] uppercase font-bold tracking-wider text-(--text-muted) hidden sm:inline">
          Device
        </span>
        <div
          role="group"
          aria-label="Preview device viewport"
          className="flex items-center gap-1 p-1 rounded-xl border"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          {DEVICES.map((d) => {
            const Icon = d.icon;
            const active = device === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onDeviceChange(d.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#c5a880] text-[#171412] font-semibold'
                    : 'text-(--text-secondary) hover:text-(--text-primary)'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Isolated Preview Theme Toggle */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] uppercase font-bold tracking-wider text-(--text-muted)">
          Sample Theme
        </span>
        <div
          role="group"
          aria-label="Isolated preview theme"
          className="flex items-center gap-1 p-1 rounded-xl border"
          style={{
            backgroundColor: 'var(--surface-primary)',
            borderColor: 'var(--border-color)'
          }}
        >
          <button
            type="button"
            onClick={() => onPreviewThemeChange('light')}
            aria-pressed={previewTheme === 'light'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              previewTheme === 'light'
                ? 'bg-[#c5a880] text-[#171412] font-semibold'
                : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => onPreviewThemeChange('dark')}
            aria-pressed={previewTheme === 'dark'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              previewTheme === 'dark'
                ? 'bg-[#c5a880] text-[#171412] font-semibold'
                : 'text-(--text-secondary) hover:text-(--text-primary)'
            }`}
          >
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </div>
  );
}

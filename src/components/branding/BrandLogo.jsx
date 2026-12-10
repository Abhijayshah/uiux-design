import { useId } from 'react';

/**
 * Reusable geometric brand mark and horizontal lockup for UI/UX Studio Labs.
 * Uses scoped SVG gradient IDs to avoid collisions when rendered multiple times on a page.
 */
export default function BrandLogo({
  variant = 'horizontal', // 'horizontal' | 'icon'
  size = 'md', // 'sm' | 'md' | 'lg'
  subtitle = 'VIT Bhopal University',
  showSubtitle = true,
  className = ''
}) {
  const uid = useId().replace(/:/g, '');
  const primaryGradId = `studio-brand-${uid}`;
  const accentGradId = `studio-accent-${uid}`;

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11'
  };

  const titleSizes = {
    sm: 'text-xs md:text-sm',
    md: 'text-sm md:text-base',
    lg: 'text-base md:text-lg'
  };

  const mark = (
    <svg
      viewBox="0 0 64 64"
      className={`${iconSizes[size] || iconSizes.md} shrink-0 drop-shadow-xs`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={primaryGradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id={accentGradId} x1="35" y1="35" x2="49" y2="49" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill={`url(#${primaryGradId})`} />
      <rect x="15" y="15" width="14" height="14" rx="4" fill="#FFFFFF" />
      <rect x="35" y="15" width="14" height="14" rx="7" stroke="#FFFFFF" strokeWidth="3.2" />
      <rect x="15" y="35" width="14" height="14" rx="7" stroke="#FFFFFF" strokeWidth="3.2" />
      <rect x="35" y="35" width="14" height="14" rx="4" fill={`url(#${accentGradId})`} />
      <circle cx="42" cy="42" r="2.5" fill="#FFFFFF" />
    </svg>
  );

  if (variant === 'icon') {
    return <span className={`inline-flex items-center justify-center ${className}`}>{mark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <span className="flex flex-col text-left">
        <span
          className={`font-extrabold tracking-tight leading-tight text-(--text-primary) ${
            titleSizes[size] || titleSizes.md
          }`}
        >
          UI/UX Studio Labs
        </span>
        {showSubtitle && (
          <span className="text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-bold leading-tight">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}

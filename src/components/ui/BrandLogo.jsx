import { instituteConfig } from '../../config/instituteConfig';

/**
 * Geometric academic crest paired with the configurable institute wordmark.
 */
export function BrandLogo({ theme = 'dark', showTagline = false }) {
  const isDark = theme === 'dark';

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isDark ? '#172648' : '#101B35'}
          stroke={isDark ? 'rgba(255,255,255,0.14)' : 'transparent'}
          strokeWidth="2"
        />
        <path
          d="M16 44V22.5C16 20.567 17.567 19 19.5 19H30V44C26.5 41.8 21.5 41.5 16 44Z"
          fill="#FAF8F4"
          fillOpacity="0.96"
        />
        <path
          d="M48 44V22.5C48 20.567 46.433 19 44.5 19H34V44C37.5 41.8 42.5 41.5 48 44Z"
          fill="#FAF8F4"
          fillOpacity="0.82"
        />
        <path d="M32 13L36.5 19H27.5L32 13Z" fill="#F59E0B" />
        <rect x="30.5" y="19" width="3" height="27" rx="1.5" fill="#F59E0B" />
        <path
          d="M14 48.5C20.5 46 26.5 46 32 48.5C37.5 46 43.5 46 50 48.5"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-medium tracking-tight sm:text-xl ${
            isDark ? 'text-white' : 'text-[#101B35]'
          }`}
        >
          {instituteConfig.brand.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[11px] font-medium ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {instituteConfig.brand.tagline}
          </span>
        )}
      </span>
    </span>
  );
}

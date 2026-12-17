import { DemoBadge } from './DemoBadge';

/**
 * Consistent editorial header block shared across landing page sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  demoLabel,
  theme = 'light',
  align = 'left',
}) {
  const isDark = theme === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      {(eyebrow || demoLabel) && (
        <div className="flex flex-wrap items-center gap-2.5">
          {eyebrow && (
            <span
              className={`text-sm font-semibold ${
                isDark ? 'text-[#F59E0B]' : 'text-[#B45309]'
              }`}
            >
              {eyebrow}
            </span>
          )}
          {demoLabel && (
            <DemoBadge tone={isDark ? 'dark' : 'light'}>{demoLabel}</DemoBadge>
          )}
        </div>
      )}

      <h2
        className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-[#101B35]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

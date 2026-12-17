/**
 * Subtle disclosure tag used wherever fictional/illustrative demonstration
 * data appears so claims remain transparent at every scroll depth.
 */
export function DemoBadge({ children = 'Illustrative Demo', tone = 'light', className = '' }) {
  const toneClasses = {
    light: 'border-[#E6DDD0] bg-[#FAF8F4] text-[#92400E]',
    cream: 'border-[#DDD2C0] bg-[#F4EFE6] text-[#92400E]',
    dark: 'border-white/15 bg-white/8 text-[#FBBF24]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${
        toneClasses[tone] || toneClasses.light
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'dark' ? 'bg-[#F59E0B]' : 'bg-[#D97706]'
        }`}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

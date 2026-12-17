import { highlightsData } from '../data/highlightsData';
import { Reveal } from './ui/Reveal';

export function HighlightsSection() {
  return (
    <section
      aria-label="Illustrative Institute Highlights"
      className="border-b border-[#E6DDD0] bg-[#F4EFE6] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#E6DDD0] pb-4 sm:flex-row sm:items-center">
          <h2 className="text-sm font-semibold text-[#101B35]">
            Institute Overview Metrics
          </h2>
          <p className="text-xs font-medium text-[#92400E]">
            Explicit Notice: Numbers below are illustrative demo data, not real institute statistics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlightsData.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] p-6">
                <div>
                  <p className="font-serif text-3xl font-medium tracking-tight text-[#101B35] tabular-nums sm:text-4xl">
                    {item.value}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-[#101B35]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#E6DDD0] pt-3 font-mono text-[11px] font-medium text-[#B45309]">
                  {item.demoTag}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

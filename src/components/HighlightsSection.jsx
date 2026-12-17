import { highlightsData } from '../data/highlightsData';
import { Reveal } from './ui/Reveal';

export function HighlightsSection() {
  return (
    <section
      aria-label="Illustrative Institute Highlights"
      className="bg-[#101B35] py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 border-b border-white/12 pb-4 sm:flex-row sm:items-center">
          <h2 className="text-sm font-semibold text-white">
            Institute Overview Metrics
          </h2>
          <p className="text-xs font-medium text-[#FBBF24]">
            Explicit Notice: Numbers below are illustrative demo data, not real institute statistics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlightsData.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-white/12 bg-[#172648] p-6">
                <div>
                  <p className="font-serif text-3xl font-medium tracking-tight text-[#F59E0B] tabular-nums sm:text-4xl">
                    {item.value}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-3 font-mono text-[11px] font-medium text-[#FBBF24]">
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

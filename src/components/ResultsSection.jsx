import { Award, Info } from 'lucide-react';
import { cohortBreakdownSample, featuredSampleResults } from '../data/resultsData';
import { DemoBadge } from './ui/DemoBadge';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function ResultsSection() {
  return (
    <section id="results" className="border-y border-[#E6DDD0] bg-[#F4EFE6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Outcomes Showcase"
            demoLabel="Fictional Sample Results"
            title="Consistent preparation reflected in measurable benchmarks"
            description="An annual honour roll demonstrates academic track record clearly to prospective families. Every name, rank, and score below is sample placeholder content."
          />
        </Reveal>

        <div
          role="note"
          aria-label="Fictional Results Disclaimer"
          className="mt-8 flex items-start gap-3 rounded-xl border border-[#D97706]/30 bg-[#FAF8F4] px-5 py-4 text-sm text-slate-700"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#101B35]">
              Illustrative Sample Content Notice:
            </strong>{' '}
            All student names, exam scores, percentile ranks, and batch counts shown in this
            section are fictional examples created solely for website demonstration. Replace with
            verified student results before publishing a live client site.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredSampleResults.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#101B35]/15 bg-[#101B35] p-6 text-white">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#172648] font-serif text-sm font-semibold text-[#FBBF24]"
                    >
                      {item.initials}
                    </span>
                    <DemoBadge tone="dark">Sample Result</DemoBadge>
                  </div>

                  <p className="mt-5 font-serif text-3xl font-medium tracking-tight text-[#FBBF24] tabular-nums">
                    {item.achievement}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {item.rankLabel}
                  </p>

                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.studentName}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-300">
                    {item.exam}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/12 pt-3.5 text-xs text-slate-300">
                  <p className="font-medium text-slate-200">{item.batch}</p>
                  <p className="mt-1 text-slate-400">{item.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-10 overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#FAF8F4]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DDD0] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#101B35]">
                  Sample Annual Cohort Summary Table
                </h3>
              </div>
              <span className="font-mono text-xs text-[#B45309]">
                All rows illustrative placeholder data
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6DDD0] bg-[#F4EFE6]/60 text-xs font-semibold text-slate-600">
                    <th className="px-6 py-3.5">Program Track</th>
                    <th className="px-6 py-3.5">Benchmark Category</th>
                    <th className="px-6 py-3.5">Illustrative Demo Figure</th>
                    <th className="px-6 py-3.5">Client Replacement Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DDD0]">
                  {cohortBreakdownSample.map((row) => (
                    <tr key={row.track} className="hover:bg-[#F4EFE6]/35">
                      <td className="px-6 py-4 font-semibold text-[#101B35]">
                        {row.track}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{row.metric}</td>
                      <td className="px-6 py-4 font-mono font-medium text-[#B45309] tabular-nums">
                        {row.figure}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{row.context}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

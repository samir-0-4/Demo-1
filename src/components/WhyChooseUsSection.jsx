import { methodologyPillars } from '../data/highlightsData';
import { DemoBadge } from './ui/DemoBadge';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const sampleProgressRows = [
  { subject: 'Physics — Rotational Motion', accuracy: '84%', status: 'On Track' },
  { subject: 'Chemistry — Thermodynamics', accuracy: '78%', status: 'Doubt Clinic Scheduled' },
  { subject: 'Mathematics — Definite Integrals', accuracy: '91%', status: 'Strong Mastery' },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-[#101B35] py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader
              theme="dark"
              eyebrow="Why Choose EduPrime"
              title="An academic system designed around steady weekly improvement"
              description="Serious competitive and board preparation depends on daily discipline—clear classroom instruction, prompt doubt resolution, structured material, and honest parent feedback."
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 rounded-xl border border-white/14 bg-[#172648] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Weekly Progress Snapshot
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Sample Parent Review Report Format
                  </p>
                </div>
                <DemoBadge tone="dark">Sample UI Preview</DemoBadge>
              </div>

              <div className="mt-4 space-y-3">
                {sampleProgressRows.map((row) => (
                  <div
                    key={row.subject}
                    className="flex flex-col justify-between gap-1.5 rounded-lg border border-white/10 bg-[#101B35] px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{row.subject}</p>
                      <p className="text-xs text-slate-400">{row.status}</p>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#FBBF24] tabular-nums">
                      {row.accuracy} accuracy
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-slate-300">
                Illustrative preview showing how fortnightly test diagnostics can be summarized
                for students and parents—not live student data.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-white/12 border-y border-white/12">
            {methodologyPillars.map((pillar, idx) => (
              <Reveal key={pillar.id} delayMs={idx * 50}>
                <article className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[#F59E0B] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl font-medium text-white sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {pillar.summary}
                    </p>
                    <p className="mt-2 text-xs font-medium text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

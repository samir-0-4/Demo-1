import aboutClassroomImg from '../assets/images/about-classroom.jpg';
import heroMentorshipImg from '../assets/images/hero-mentorship.jpg';
import studyMaterialImg from '../assets/images/study-material.jpg';
import testSeriesImg from '../assets/images/test-series.jpg';
import { methodologyPillars } from '../data/highlightsData';
import { DemoBadge } from './ui/DemoBadge';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const studyModes = [
  {
    id: 'mode-classroom',
    title: 'Small-Batch Classes',
    subtitle: 'Capped classroom seating for active teacher interaction and concept depth.',
    image: aboutClassroomImg,
    alt: 'Students writing notes in a sunlit small-batch classroom',
  },
  {
    id: 'mode-doubts',
    title: 'Doubt-Solving Clinics',
    subtitle: 'Dedicated post-class mentor desks so conceptual gaps never accumulate.',
    image: heroMentorshipImg,
    alt: 'Mentor reviewing notebook physics diagrams with attentive students',
  },
  {
    id: 'mode-material',
    title: 'Printed Study Material',
    subtitle: 'Structured modular booklets, formula guides, and graded DPP sheets.',
    image: studyMaterialImg,
    alt: 'Neatly stacked cream and navy study modules beside an open notebook',
  },
  {
    id: 'mode-tests',
    title: 'Weekly Test Series',
    subtitle: 'Regular OMR & diagnostic assessments with detailed accuracy tracking.',
    image: testSeriesImg,
    alt: 'Student filling bubbles on a practice OMR test answer sheet',
  },
];

const sampleProgressRows = [
  { subject: 'Physics — Rotational Motion', accuracy: '84%', status: 'On Track' },
  { subject: 'Chemistry — Thermodynamics', accuracy: '78%', status: 'Doubt Clinic Scheduled' },
  { subject: 'Mathematics — Definite Integrals', accuracy: '91%', status: 'Strong Mastery' },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-[#101B35] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            align="center"
            theme="dark"
            eyebrow="Why Choose EduPrime"
            title="How Our Academic System Works Every Week"
            description="Combining structured study modes with disciplined teaching methodology, doubt resolution, printed material, progress tracking, and small-batch care."
          />
        </Reveal>

        {/* 4-Card Study Mode Visual Strip inspired by reference bottom showcase */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {studyModes.map((mode, idx) => (
            <Reveal key={mode.id} delayMs={idx * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-white/14 bg-white text-[#101B35]">
                <ImageWithFallback
                  src={mode.image}
                  alt={mode.alt}
                  fallbackLabel={mode.title}
                  fallbackSubtext="Illustrative study mode visual"
                  containerClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-center p-4 text-center">
                  <h3 className="text-base font-semibold text-[#101B35]">
                    {mode.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {mode.subtitle}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 5 Pillars + Sample Progress Tracking Snapshot */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {methodologyPillars.map((pillar, idx) => (
                <Reveal key={pillar.id} delayMs={idx * 45}>
                  <article className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-sm font-medium text-[#F59E0B] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-xl font-medium text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {pillar.summary}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-slate-400">
                        {pillar.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="rounded-2xl border border-white/14 bg-[#172648] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Weekly Progress Tracking Preview
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Sample Parent Diagnostic Report Format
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
      </div>
    </section>
  );
}

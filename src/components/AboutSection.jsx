import { BookOpen, Compass, Layers, Users } from 'lucide-react';
import aboutClassroomImg from '../assets/images/about-classroom.jpg';
import { instituteConfig } from '../config/instituteConfig';
import { aboutPillars } from '../data/highlightsData';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const pillarIcons = {
  philosophy: Compass,
  attention: Users,
  curriculum: Layers,
  support: BookOpen,
};

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="About EduPrime Academy"
            demoLabel="Fictional Showcase Institution"
            title="Welcome to EduPrime Academy: Disciplined Guidance Built on Clarity"
            description="A transparent demonstration layout showing how a coaching institute communicates academic culture, mentorship structure, and parent trust."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF8F4] shadow-sm">
              <ImageWithFallback
                src={aboutClassroomImg}
                alt="Students seated in a calm small-batch classroom studying handwritten notes"
                fallbackLabel="Small-Batch Classroom Environment"
                fallbackSubtext="Illustrative classroom environment image"
                containerClassName="aspect-[16/10] w-full"
                className="h-full w-full object-cover"
              />
              <div className="border-t border-[#E6DDD0] bg-[#FAF8F4] px-5 py-3 text-xs font-medium text-slate-600">
                Illustrative small-batch classroom visual · {instituteConfig.brand.name}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={70} className="space-y-5 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              Welcome to <strong className="font-semibold text-[#101B35]">{instituteConfig.brand.name}</strong>,
              a fictional demonstration institute built to showcase how serious coaching
              academies present their teaching philosophy online. Classes are structured around
              first-principles understanding before speed drills, helping students build steady
              confidence across both school boards and national entrance exams.
            </p>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              By pairing capped batch sizes with scheduled doubt-clearing clinics, modular
              printed study material, and fortnightly parent progress summaries, every learner
              receives consistent academic accountability throughout the year rather than
              getting lost in overcrowded halls.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPillars.map((pillar, idx) => {
            const IconComponent = pillarIcons[pillar.id] || BookOpen;
            return (
              <Reveal key={pillar.id} delayMs={idx * 60}>
                <article className="h-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] p-6 transition-colors hover:border-[#101B35]/35">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#101B35] text-[#F59E0B]">
                    <IconComponent className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#101B35]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
    <section id="about" className="bg-[#FAF8F4] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]">
            <ImageWithFallback
              src={aboutClassroomImg}
              alt="Students seated in a calm small-batch classroom studying handwritten notes"
              fallbackLabel="Small-Batch Classroom Environment"
              fallbackSubtext="Illustrative classroom environment image"
              containerClassName="aspect-[4/3] w-full"
              className="h-full w-full object-cover"
            />
            <div className="border-t border-[#E6DDD0] bg-[#FAF8F4] p-5">
              <p className="text-xs font-semibold text-[#B45309]">
                Fictional Brand Overview
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {instituteConfig.brand.name} demonstrates how an established coaching institute
                can communicate academic discipline, parent transparency, and mentorship culture online.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeader
              eyebrow="About EduPrime Academy"
              demoLabel="Illustrative Showcase"
              title="Structured coaching that values understanding over shortcuts"
              description="Built for ambitious school and entrance-exam learners, this demo presents a calm, parent-trusted academic framework centered on small classrooms, paced syllabi, and consistent mentor accountability."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {aboutPillars.map((pillar, idx) => {
              const IconComponent = pillarIcons[pillar.id] || BookOpen;
              return (
                <Reveal key={pillar.id} delayMs={idx * 70}>
                  <article className="h-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/60 p-6 transition-colors hover:border-[#101B35]/30 hover:bg-[#F4EFE6]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DDD0] bg-[#FAF8F4] text-[#101B35]">
                      <IconComponent className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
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
      </div>
    </section>
  );
}

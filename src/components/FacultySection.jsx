import { facultyData } from '../data/facultyData';
import { DemoBadge } from './ui/DemoBadge';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function FacultySection() {
  return (
    <section id="faculty" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Academic Mentors"
            demoLabel="Illustrative Faculty Profiles"
            title="Experienced Educators Guiding Every Batch"
            description="Fictional faculty cards demonstrating how subject mentors, qualifications, and teaching focus areas can be presented clearly to families."
          />
        </Reveal>

        <div className="mx-auto mt-6 max-w-2xl rounded-lg border border-[#E6DDD0] bg-[#FAF8F4] px-4 py-3 text-center text-xs leading-relaxed text-slate-700">
          <strong className="font-semibold text-[#101B35]">Demo Disclosure:</strong> Names,
          portraits, and qualifications shown below are illustrative placeholders and do not
          imply real teaching staff.
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {facultyData.map((mentor, idx) => (
            <Reveal key={mentor.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] border-t-4 border-t-[#101B35] bg-[#FAF8F4] shadow-sm">
                <ImageWithFallback
                  src={mentor.image}
                  alt={mentor.imageAlt}
                  fallbackLabel={mentor.name}
                  fallbackSubtext={mentor.role}
                  containerClassName="aspect-square w-full border-b border-[#E6DDD0]"
                  className="h-full w-full object-cover object-top"
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <DemoBadge tone="light">Sample Faculty Profile</DemoBadge>
                      <span className="font-mono text-xs font-medium text-[#B45309] tabular-nums">
                        {mentor.experience}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#101B35]">
                      {mentor.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#B45309]">
                      {mentor.role}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {mentor.credentials}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {mentor.bio}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E6DDD0] pt-4">
                    {mentor.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#E6DDD0] bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

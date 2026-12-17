import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpenCheck,
  Clock,
  Compass,
  GraduationCap,
  Stethoscope,
  Target,
} from 'lucide-react';
import { courseCategories, coursesData } from '../data/coursesData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const courseIcons = {
  Atom,
  Stethoscope,
  Compass,
  BookOpenCheck,
  GraduationCap,
  Target,
};

export function CoursesSection({ onSelectCourse }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCourses =
    activeCategory === 'all'
      ? coursesData
      : coursesData.filter((course) => course.category === activeCategory);

  const handleEnquire = (courseTitle) => {
    if (onSelectCourse) {
      onSelectCourse(courseTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="border-y border-[#E6DDD0] bg-[#F4EFE6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              eyebrow="Academic Programs"
              demoLabel="Illustrative Course Catalog"
              title="Structured coaching tracks for every milestone"
              description="Six representative classroom programs demonstrating how an institute can present batch focus, illustrative durations, and direct enquiry links."
            />
          </Reveal>

          <div
            role="group"
            aria-label="Filter courses by stream"
            className="flex flex-wrap gap-2"
          >
            {courseCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#101B35] text-white'
                      : 'border border-[#DDD2C0] bg-[#FAF8F4] text-[#101B35] hover:border-[#101B35]/35'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course, idx) => {
            const Icon = courseIcons[course.iconName] || BookOpenCheck;

            return (
              <Reveal key={course.id} delayMs={idx * 50}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] p-7 transition-colors hover:border-[#101B35]/30">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#101B35] text-[#F59E0B]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-[#E6DDD0] bg-[#F4EFE6] px-2.5 py-1 text-xs font-medium text-slate-700">
                        {course.targetAudience}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium tracking-tight text-[#101B35]">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {course.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#E6DDD0] bg-[#F4EFE6]/70 px-3.5 py-2 text-xs text-[#101B35]">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-medium">
                        Duration: <span className="font-mono text-slate-700">{course.duration}</span>
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-[#E6DDD0] pt-4 text-sm text-slate-700">
                      {course.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => handleEnquire(course.title)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#101B35] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#101B35] hover:text-white"
                    >
                      <span>Enquire for {course.title}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

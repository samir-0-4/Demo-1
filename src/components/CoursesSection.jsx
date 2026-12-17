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
    <section id="courses" className="border-y border-[#E6DDD0] bg-[#FAF8F4] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Academic Programs"
            demoLabel="Illustrative Course Catalog"
            title="Courses"
            description="Learn smart with structured classroom tracks. Six sample coaching programs showing curriculum depth, illustrative durations, and direct enquiry flow."
          />
        </Reveal>

        <div
          role="group"
          aria-label="Filter courses by stream"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {courseCategories.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#101B35] text-white'
                    : 'border border-[#DDD2C0] bg-white text-[#101B35] hover:border-[#101B35]/40'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course, idx) => {
            const Icon = courseIcons[course.iconName] || BookOpenCheck;

            return (
              <Reveal key={course.id} delayMs={idx * 50}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#101B35]/15 bg-white shadow-[0_8px_24px_-12px_rgba(16,27,53,0.12)] transition-colors hover:border-[#101B35]/35">
                  {/* Signature dark-navy header bar inspired by reference course cards */}
                  <div className="flex items-center justify-center gap-2.5 bg-[#101B35] px-5 py-4 text-center text-white">
                    <Icon className="h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="text-base font-semibold tracking-wide">
                      {course.title}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-md bg-[#F4EFE6] px-2.5 py-1 font-semibold text-[#101B35]">
                          {course.targetAudience}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono font-medium text-[#B45309]">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          {course.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        {course.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#E6DDD0] pt-4 text-sm text-slate-700">
                        {course.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex justify-center pt-2">
                      <button
                        type="button"
                        onClick={() => handleEnquire(course.title)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101B35] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F59E0B] hover:text-[#101B35]"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>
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

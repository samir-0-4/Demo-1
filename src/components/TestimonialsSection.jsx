import { Quote } from 'lucide-react';
import { testimonialsData } from '../data/testimonialsData';
import { DemoBadge } from './ui/DemoBadge';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Student Voices"
            demoLabel="Sample Demo Testimonials"
            title="What Thoughtful Guidance Feels Like Across the Academic Year"
            description="Illustrative sample student perspectives demonstrating how authentic classroom feedback builds trust with visiting parents."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonialsData.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#E6DDD0] bg-[#F4EFE6]/55 p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote
                      className="h-5 w-5 text-[#D97706]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <DemoBadge tone="light">{item.badge}</DemoBadge>
                  </div>

                  <blockquote className="mt-5 border-l-2 border-[#F59E0B] pl-4 text-base leading-relaxed text-[#101B35]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-[#E6DDD0] pt-4">
                  <p className="font-serif text-lg font-medium text-[#101B35]">
                    {item.studentName}
                  </p>
                  <p className="text-xs font-medium text-slate-600">{item.program}</p>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

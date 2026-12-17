import { ArrowRight, CheckCircle2 } from 'lucide-react';
import heroMentorshipImg from '../assets/images/hero-mentorship.jpg';
import { instituteConfig } from '../config/instituteConfig';
import { DemoBadge } from './ui/DemoBadge';
import { ImageWithFallback } from './ui/ImageWithFallback';

export function HeroSection({ onEnquireClick }) {
  const { hero } = instituteConfig;

  return (
    <section
      id="home"
      className="bg-[#101B35] pt-12 pb-16 text-white sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <DemoBadge tone="dark">Fictional Demo Showcase</DemoBadge>
            <span className="text-sm font-medium text-slate-300">
              JEE, NEET, Foundation &amp; Boards
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.target}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#FBBF24] sm:text-base"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.target}
              onClick={() => onEnquireClick && onEnquireClick()}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-[#172648] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-[#22355F] sm:text-base"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul
            aria-label="Academic practice highlights"
            className="mt-10 grid grid-cols-1 gap-3 border-t border-white/12 pt-6 sm:grid-cols-3 sm:gap-4"
          >
            {hero.trustIndicators.map((indicator) => (
              <li key={indicator} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{indicator}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-white/14 bg-[#172648]">
            <ImageWithFallback
              src={heroMentorshipImg}
              alt="Educator guiding three Indian students through physics concepts in a sunlit study hall"
              fallbackLabel="EduPrime Classroom Mentorship"
              fallbackSubtext="Illustrative coaching studio photograph"
              priority
              containerClassName="aspect-[16/10] w-full"
              className="h-full w-full object-cover object-center"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B1326] px-5 py-3.5 text-xs text-slate-300">
              <span className="font-medium text-white">
                Illustrative Classroom Mentorship Scene
              </span>
              <span className="font-mono text-[#FBBF24]">
                Concept Clarity · Weekly Review
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

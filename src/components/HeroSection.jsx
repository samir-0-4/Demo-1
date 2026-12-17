import { ArrowRight, CheckCircle2, Globe, Phone } from 'lucide-react';
import heroStudentImg from '../assets/images/hero-student.jpg';
import { instituteConfig } from '../config/instituteConfig';
import { DemoBadge } from './ui/DemoBadge';
import { ImageWithFallback } from './ui/ImageWithFallback';

const EXAM_STREAMS = [
  'JEE',
  'NEET',
  'FOUNDATION',
  'CLASS 10 BOARDS',
  'CLASS 12 BOARDS',
  'COMPETITIVE EXAMS',
];

export function HeroSection({ onEnquireClick }) {
  const { hero, contact } = instituteConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF8F4] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-md bg-[#F59E0B] px-3 py-1 text-xs font-bold tracking-wide text-[#101B35]">
              ADMISSIONS OPEN · DEMO SHOWCASE
            </span>
            <DemoBadge tone="cream">Fictional Brand</DemoBadge>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#101B35] sm:text-5xl lg:text-[52px]">
            {hero.headline}
          </h1>

          <div className="mt-4 inline-block rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3.5 py-1.5 text-sm font-semibold text-[#101B35]">
            Now Open for Registrations — Illustrative Academic Track
          </div>

          <p className="mt-4 text-xs font-bold tracking-wider text-[#101B35] sm:text-sm">
            {EXAM_STREAMS.join('  |  ')}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {hero.supportingText}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.target}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101B35] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#172648] sm:text-base"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 text-[#F59E0B]" strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.target}
              onClick={() => onEnquireClick && onEnquireClick()}
              className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#FBBF24] sm:text-base"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-700 sm:text-sm">
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#101B35]"
            >
              <Phone className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono font-semibold text-[#101B35]">
                {contact.phoneDisplay}
              </span>
              <span className="text-xs text-slate-500">(Placeholder)</span>
            </a>

            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono text-xs text-slate-600">
                eduprime-demo.example
              </span>
            </span>
          </div>

          <ul
            aria-label="Academic practice highlights"
            className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#E6DDD0] pt-5 sm:grid-cols-3 sm:gap-4"
          >
            {hero.trustIndicators.map((indicator) => (
              <li key={indicator} className="flex items-start gap-2 text-xs font-medium text-[#101B35] sm:text-sm">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{indicator}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
          {/* Architectural dot matrix accent inspired by coaching brochure layouts */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -left-4 hidden grid-cols-6 gap-2.5 opacity-25 sm:grid"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#101B35]" />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -bottom-4 hidden grid-cols-5 gap-2.5 opacity-25 sm:grid"
          >
            {Array.from({ length: 15 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#B45309]" />
            ))}
          </div>

          {/* Deep navy arched visual stage framing the student portrait */}
          <div className="relative mx-auto overflow-hidden rounded-t-[200px] rounded-b-2xl border-2 border-[#101B35] bg-[#101B35] shadow-xl">
            <ImageWithFallback
              src={heroStudentImg}
              alt="Illustrative portrait of a smiling student holding academic books against a deep navy backdrop"
              fallbackLabel="EduPrime Student Mentorship"
              fallbackSubtext="Illustrative student portrait"
              priority
              containerClassName="aspect-[4/4.6] w-full bg-[#101B35]"
              className="h-full w-full object-cover object-top"
            />

            <div className="border-t border-white/15 bg-[#0B1326] px-5 py-3.5 text-center text-xs text-slate-200">
              <span className="font-semibold text-[#F59E0B]">
                Illustrative Demo Visual
              </span>{' '}
              · Structured Classroom &amp; Doubt Mentorship
            </div>
          </div>

          {/* Honest rotated callout badge echoing reference scholarship card */}
          <div className="mt-4 rounded-xl border border-[#101B35]/15 bg-white px-4 py-3 shadow-md sm:absolute sm:top-6 sm:-right-4 sm:mt-0 sm:max-w-[195px] sm:rotate-2">
            <p className="text-[10px] font-bold tracking-wider text-[#B45309]">
              ILLUSTRATIVE FEATURE
            </p>
            <p className="mt-0.5 font-serif text-lg font-semibold leading-tight text-[#101B35]">
              Scholarship &amp; Batch Info
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-600">
              Replace with your institute&apos;s real admission test dates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { instituteConfig } from '../config/instituteConfig';

/**
 * Full-width deep navy top admission ticker inspired by established Indian
 * coaching institute portals, keeping the fictional demo disclosure visible immediately.
 */
export function DemoTopBar() {
  if (!instituteConfig.demoMode.enabled) return null;

  return (
    <div className="bg-[#101B35] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[11px] font-medium tracking-wide sm:px-6 sm:text-xs lg:px-8">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#F59E0B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            DEMO ADMISSIONS OPEN
          </span>
          <span className="hidden text-white/35 sm:inline" aria-hidden="true">|</span>
          <span className="text-slate-200">
            JEE &amp; NEET 2027 BATCHES &nbsp;|&nbsp; CLASS 10 &amp; 12 BOARDS &nbsp;|&nbsp; FOUNDATION &amp; COMPETITIVE TRACKS
          </span>
          <span className="hidden text-white/35 md:inline" aria-hidden="true">|</span>
          <span className="text-slate-300">
            Fictional Demo Brand &amp; Illustrative Data
          </span>
        </p>

        <a
          href="#contact"
          className="shrink-0 font-semibold text-[#FBBF24] underline decoration-[#F59E0B]/50 underline-offset-4 transition-colors hover:text-white"
        >
          Enquire Now
        </a>
      </div>
    </div>
  );
}

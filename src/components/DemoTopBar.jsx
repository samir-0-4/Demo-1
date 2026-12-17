import { instituteConfig } from '../config/instituteConfig';

/**
 * Slim top announcement bar making the fictional demonstration nature
 * unambiguous before the user even scrolls.
 */
export function DemoTopBar() {
  if (!instituteConfig.demoMode.enabled) return null;

  return (
    <div className="border-b border-white/10 bg-[#0B1326] text-slate-200">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 leading-snug">
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
            aria-hidden="true"
          />
          <span>{instituteConfig.demoMode.disclosureBanner}</span>
        </p>
        <a
          href="#contact"
          className="shrink-0 font-medium text-[#FBBF24] underline decoration-[#F59E0B]/50 underline-offset-4 transition-colors hover:text-white"
        >
          Preview Enquiry Flow
        </a>
      </div>
    </div>
  );
}

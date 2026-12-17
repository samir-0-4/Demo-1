import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, instituteConfig } from '../config/instituteConfig';
import { BrandLogo } from './ui/BrandLogo';

export function Navbar({ activeSection, onEnquireClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleEnquirePress = () => {
    setMobileOpen(false);
    if (onEnquireClick) {
      onEnquireClick();
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6DDD0] bg-white">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleNavClick}
          className="rounded-md py-1"
          aria-label={`${instituteConfig.brand.name} — Back to top`}
        >
          <BrandLogo theme="light" showTagline />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {instituteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#101B35]'
                    : 'text-slate-600 hover:bg-[#FAF8F4] hover:text-[#101B35]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-0.5 left-3.5 h-0.5 rounded-full bg-[#F59E0B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={instituteConfig.contact.phoneHref}
            title="Placeholder demo phone number"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#101B35]/20 bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#101B35] transition-colors hover:border-[#101B35]/45"
          >
            <Phone className="h-3.5 w-3.5 text-[#B45309]" strokeWidth={2} aria-hidden="true" />
            <span className="font-mono">{instituteConfig.contact.phoneDisplay}</span>
          </a>

          <a
            href="#contact"
            onClick={handleEnquirePress}
            className="inline-flex items-center justify-center rounded-full bg-[#101B35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F59E0B] hover:text-[#101B35]"
          >
            Enquire Now
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            onClick={handleEnquirePress}
            className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] px-3.5 py-2 text-xs font-semibold text-[#101B35] transition-colors hover:bg-[#FBBF24] sm:text-sm"
          >
            Enquire Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DDD0] bg-[#FAF8F4] text-[#101B35] transition-colors hover:bg-[#F4EFE6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#E6DDD0] bg-white px-4 pt-3 pb-6 shadow-lg sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {instituteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#101B35] text-white'
                        : 'text-[#101B35] hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#E6DDD0] pt-4 sm:grid-cols-2">
            <a
              href="#contact"
              onClick={handleEnquirePress}
              className="inline-flex items-center justify-center rounded-full bg-[#101B35] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#172648]"
            >
              Enquire Now
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#101B35]/20 bg-[#FAF8F4] px-4 py-3 text-sm font-semibold text-[#101B35] transition-colors hover:bg-[#F4EFE6]"
            >
              <MessageCircle className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} aria-hidden="true" />
              WhatsApp Demo Line
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, instituteConfig } from '../config/instituteConfig';
import { coursesData } from '../data/coursesData';
import { BrandLogo } from './ui/BrandLogo';

export function Footer({ onSelectCourse }) {
  const { brand, contact, navigation, socialLinks, demoMode } = instituteConfig;

  const handleCourseLinkClick = (courseTitle) => {
    if (onSelectCourse) {
      onSelectCourse(courseTitle);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1326] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-block rounded-md">
              <BrandLogo theme="dark" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {demoMode.disclosureShort}
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#101B35] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#F59E0B]/60 hover:text-[#FBBF24]"
              >
                <MessageCircle className="h-4 w-4 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp Demo Enquiry ({contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-[#FBBF24]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">Sample Programs</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {coursesData.map((course) => (
                <li key={course.id}>
                  <a
                    href="#contact"
                    onClick={() => handleCourseLinkClick(course.title)}
                    className="text-slate-300 transition-colors hover:text-[#FBBF24]"
                  >
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white">
              Demo Contact &amp; Social Placeholders
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-slate-200">
                    {contact.address.line1}, {contact.address.line2}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#FBBF24]">
                    {contact.address.fictionalNote}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="font-mono text-xs text-slate-300 hover:text-white"
                >
                  {contact.phoneDisplay} (Placeholder)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-xs text-slate-300">{contact.email}</span>
              </li>
            </ul>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-medium text-slate-400">
                Social Channel Placeholders
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={`${social.name} placeholder (${social.handle}) — configure in instituteConfig.js`}
                    title={`${social.name} placeholder (${social.handle}) — configure in src/config/instituteConfig.js`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#101B35] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-[#F59E0B]/50 hover:text-white"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {brand.copyrightHolder}. Built for client sales
            demonstration.
          </p>
          <p>
            Editable via{' '}
            <code className="rounded bg-[#101B35] px-1.5 py-0.5 font-mono text-slate-200">
              src/config/instituteConfig.js
            </code>{' '}
            and{' '}
            <code className="rounded bg-[#101B35] px-1.5 py-0.5 font-mono text-slate-200">
              src/data/*
            </code>
          </p>
        </div>
      </div>
    </footer>
  );
}

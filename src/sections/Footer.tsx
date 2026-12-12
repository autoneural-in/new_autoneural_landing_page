import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { ALL_SERVICES } from '../data/services';

export function Footer() {
  const featuredServices = ALL_SERVICES.slice(0, 8);

  return (
    <footer className="bg-[#090A0D] text-neutral-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <a href="#top" className="inline-block bg-white rounded-lg px-3 py-2">
              <img
                src={COMPANY_INFO.logoSrc}
                alt="AutoNeural Solutions logo"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="mt-4 text-sm font-semibold text-white">
              {COMPANY_INFO.legalName}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#D6BE96] font-semibold">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
              Software engineering and AI automation studio in Kolkata—building agents, SaaS,
              analytics, and cloud platforms.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a
                    href={service.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="#services" className="text-white font-semibold underline underline-offset-4 hover:text-[#93C5FD] transition-colors">
                  View all 21 services →
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-white transition-colors">
                  Industries
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-white transition-colors">
                  Partners
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Contact &amp; Channels
            </h3>
            <div className="mt-4 space-y-2.5 text-sm">
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">{COMPANY_INFO.address}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>&copy; 2026 {COMPANY_INFO.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            {COMPANY_INFO.legalLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

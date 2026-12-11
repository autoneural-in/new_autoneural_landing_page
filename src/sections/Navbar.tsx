import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRIMARY_NAV_ITEMS } from '../data/navigation';
import { COMPANY_INFO } from '../data/company';

interface NavbarProps {
  onSelectServiceCategory?: (categoryLabel: string) => void;
}

export function Navbar({ onSelectServiceCategory }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleCategoryJump = (label: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectServiceCategory?.(label);
    const target = document.getElementById('services');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className={`sticky top-0 z-50 border-b border-black/10 transition-all duration-200 ${
        scrolled ? 'bg-[#F3F7FC]/95 backdrop-blur-md shadow-xs' : 'bg-[#F3F7FC]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#165DFF]"
          aria-label="AutoNeural Solutions Home"
        >
          <img
            src={COMPANY_INFO.logoSrc}
            alt="AutoNeural logo"
            className="h-12 w-auto object-contain mix-blend-multiply"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.dropdown) {
              return (
                <div key={item.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#111111] hover:text-[#04783A] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#165DFF]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#04783A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                        className="absolute left-0 top-full mt-2 w-80 rounded-xl bg-white border border-black/10 shadow-lg p-2 z-50"
                      >
                        <div className="px-3 py-2 border-b border-black/5">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#616161]">
                            21 Capabilities Across 5 Practices
                          </p>
                        </div>
                        <div className="mt-1 space-y-0.5">
                          {item.dropdown.map((sub) => (
                            <button
                              key={sub.label}
                              type="button"
                              onClick={() => handleCategoryJump(sub.label)}
                              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#E7FFF0] transition-colors group"
                            >
                              <span className="block text-sm font-semibold text-[#111111] group-hover:text-[#04783A]">
                                {sub.label}
                              </span>
                              <span className="block text-xs text-[#595959] mt-0.5 leading-snug">
                                {sub.description}
                              </span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold text-[#111111] hover:text-[#04783A] transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#165DFF]"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF] shadow-xs"
          >
            Book a Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-black/15 text-[#111111] hover:bg-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-black/10 bg-[#F3F7FC] px-4 py-4 space-y-2">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#111111] hover:bg-white hover:text-[#04783A]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-3 mt-2 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A]"
          >
            Book a Consultation
          </a>
        </div>
      ) : null}
    </motion.header>
  );
}

import { TECHNOLOGY_ROWS } from '../data/technologies';
import { TechLogoIcon } from '../components/TechLogoIcon';
import { SectionHeader } from '../components/SectionHeader';

export function TechnologyMarquee() {
  return (
    <section className="py-16 sm:py-20 bg-[#F3F7FC] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Engineering & Integration Stack"
            eyebrowAccent="blue"
            title="Modern Architecture Across Every Layer."
            highlightWord="Every Layer."
            description="Selected per project requirements across frontend interfaces, scalable backends, cloud infrastructure, and applied AI workflows."
          />
          <p className="text-xs text-[#595959] max-w-xs leading-relaxed">
            Includes confirmed homepage capabilities (React, Next.js, LLMs, RAG, Voice AI, WhatsApp
            Business &amp; APIs) alongside standard full-stack engineering tooling.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {TECHNOLOGY_ROWS.map((row) => {
          const animClass =
            row.direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';
          return (
            <div key={row.id} className="marquee-track">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#595959]">
                  {row.label}
                </p>
              </div>
              <div className="relative overflow-hidden py-1">
                <div className={`flex w-max gap-3 ${animClass}`}>
                  {[...row.items, ...row.items].map((tech, idx) => (
                    <div
                      key={`${row.id}-${tech.id}-${idx}`}
                      className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-black/10 hover:border-[#18F26A] shadow-2xs transition-colors shrink-0"
                    >
                      <span className="transition-transform duration-200 group-hover:scale-110">
                        <TechLogoIcon
                          id={tech.id}
                          shortLabel={tech.shortLabel}
                          color={tech.color}
                        />
                      </span>
                      <span className="text-sm font-semibold text-[#111111] whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

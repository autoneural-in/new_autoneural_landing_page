import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { VERIFIED_CASE_STUDIES } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';
import { ResilientImage } from '../components/ResilientImage';

const PORTFOLIO_FILTERS = [
  'All',
  'AI Agent Development',
  'AI Automation',
  'Data & Analytics',
  'CRM Development',
  'Custom Software & Web Apps',
  'Website Development',
];

const METRIC_HIGHLIGHT_STYLES = [
  { metric: 'text-[#04783A]', band: 'bg-gradient-to-r from-[#E7FFF0] via-[#E6FAFF] to-[#FCFFE0] border-[#18F26A]/35' },
  { metric: 'text-[#165DFF]', band: 'bg-gradient-to-r from-[#EEF3FF] via-[#E6FAFF] to-[#E7FFF0] border-[#165DFF]/20' },
  { metric: 'text-[#6D28D9]', band: 'bg-gradient-to-r from-[#F3EEFF] via-[#EEF3FF] to-[#E6FAFF] border-[#6D28D9]/20' },
  { metric: 'text-[#0284C7]', band: 'bg-gradient-to-r from-[#E6FAFF] via-[#EEF3FF] to-[#E7FFF0] border-[#06B6D4]/25' },
  { metric: 'text-[#526600]', band: 'bg-gradient-to-r from-[#FCFFE0] via-[#E7FFF0] to-[#E6FAFF] border-[#C6E600]/45' },
  { metric: 'text-[#165DFF]', band: 'bg-gradient-to-r from-[#EEF3FF] via-[#E6FAFF] to-[#E7FFF0] border-[#165DFF]/20' },
];

export function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredCases = useMemo(() => {
    if (selectedFilter === 'All') return VERIFIED_CASE_STUDIES;
    return VERIFIED_CASE_STUDIES.filter((item) => item.service === selectedFilter);
  }, [selectedFilter]);

  return (
    <section id="portfolio" className="py-20 sm:py-24 bg-[#F3F7FC] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Trust Is Built Through Real Work"
            eyebrowAccent="neon"
            title="Our Work Speaks Through What We Build."
            highlightWord="What We Build."
            description="Verified operational outcomes documented on autoneural.in across AI agents, workflow automation, data dashboards, CRM routing, and custom software."
          />

          <a
            href="https://autoneural.in/insights/case-studies"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#04783A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>See all customer stories on autoneural.in</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Filter case studies by discipline"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(filter)}
                className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'bg-white border border-black/10 text-[#333333] hover:border-[#18F26A] hover:text-[#04783A]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCases.map((study, idx) => {
              const highlight = METRIC_HIGHLIGHT_STYLES[idx % METRIC_HIGHLIGHT_STYLES.length];

              return (
                <motion.article
                  layout
                  key={study.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl bg-white border border-black/10 overflow-hidden flex flex-col justify-between hover:border-[#18F26A] hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <ResilientImage
                        src={study.imageUrl}
                        alt={`${study.title} — ${study.sector}`}
                        fallbackLabel={study.title}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#595959]">
                        <span>{study.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.service}</span>
                      </div>

                      <div className={`mt-4 rounded-xl border p-3.5 ${highlight.band}`}>
                        <span
                          className={`font-display text-4xl font-extrabold tracking-tight tabular-nums ${highlight.metric}`}
                        >
                          {study.metricValue}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-[#111111]">
                          {study.metricLabel}
                        </p>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-[#111111] group-hover:text-[#04783A] transition-colors">
                        {study.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A4A4A] leading-relaxed">
                        {study.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-black/5 flex flex-col gap-3">
                    <p className="text-xs text-[#595959]">{study.technologies.join(' · ')}</p>
                    <a
                      href={study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#04783A] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

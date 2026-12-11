import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRY_SOLUTIONS } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';

interface IndustriesProps {
  onEnquireService: (serviceName: string) => void;
}

export function Industries({ onEnquireService }: IndustriesProps) {
  const [selectedIndustryId, setSelectedIndustryId] = useState(INDUSTRY_SOLUTIONS[0].id);
  const activeIndustry =
    INDUSTRY_SOLUTIONS.find((item) => item.id === selectedIndustryId) ?? INDUSTRY_SOLUTIONS[0];

  return (
    <section id="industries" className="py-20 sm:py-24 bg-white border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="11 Industries We Build For"
          eyebrowAccent="blue"
          title="Industry Workflows Solved With Practical Technology."
          highlightWord="Practical Technology."
          description="Select an industry below to inspect common operational bottlenecks, recommended architecture, and whether an outcome is a documented case study or an illustrative solution benefit."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {INDUSTRY_SOLUTIONS.map((industry, idx) => {
              const selected = industry.id === selectedIndustryId;
              return (
                <motion.button
                  key={industry.id}
                  type="button"
                  whileHover={{ x: selected ? 0 : 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedIndustryId(industry.id)}
                  className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-[#F3F7FC] text-[#111111] border-black/10 hover:border-[#165DFF]'
                  }`}
                >
                  <span className="text-sm font-semibold">
                    {String(idx + 1).padStart(2, '0')}. {industry.name}
                  </span>
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      selected
                        ? 'text-[#E2FF1A]'
                        : industry.caseStudyUrl
                          ? 'text-[#04783A]'
                          : 'text-[#6D28D9]'
                    }`}
                  >
                    {industry.caseStudyUrl ? 'Verified Case' : 'Blueprint'}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                className="rounded-2xl bg-[#F3F7FC] border border-black/10 p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-black/10">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                    {activeIndustry.name}
                  </h3>
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.1em] ${
                      activeIndustry.caseStudyUrl ? 'text-[#04783A]' : 'text-[#6D28D9]'
                    }`}
                  >
                    {activeIndustry.benefitLabel}
                  </span>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#595959]">
                      Operational Challenge
                    </h4>
                    <p className="mt-2 text-base text-[#111111] leading-relaxed">
                      {activeIndustry.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#595959]">
                      Relevant Technology Solution
                    </h4>
                    <p className="mt-2 text-base text-[#333333] leading-relaxed">
                      {activeIndustry.solution}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-5 ${
                      activeIndustry.caseStudyUrl
                        ? 'bg-[#E7FFF0] border-[#18F26A]/45'
                        : 'bg-[#FCFFE0] border-[#C6E600]/55'
                    }`}
                  >
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
                      {activeIndustry.benefitLabel}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#111111]">
                      {activeIndustry.benefitText}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquireService(activeIndustry.recommendedService)}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors cursor-pointer shadow-xs"
                  >
                    <span>Discuss {activeIndustry.name} Solution</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  {activeIndustry.caseStudyUrl ? (
                    <a
                      href={activeIndustry.caseStudyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-white border border-black/15 text-sm font-semibold text-[#111111] hover:border-[#165DFF] hover:text-[#165DFF] transition-colors"
                    >
                      <span>View Documented Case Study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

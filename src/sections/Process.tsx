import { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';

const STEP_ACCENTS = [
  { num: 'text-[#090A0D]', bar: 'bg-[#090A0D]', hover: 'hover:border-[#090A0D]' },
  { num: 'text-[#1D4ED8]', bar: 'bg-[#1D4ED8]', hover: 'hover:border-[#1D4ED8]' },
  { num: 'text-[#334155]', bar: 'bg-[#334155]', hover: 'hover:border-[#334155]' },
  { num: 'text-[#090A0D]', bar: 'bg-[#090A0D]', hover: 'hover:border-[#090A0D]' },
  { num: 'text-[#1D4ED8]', bar: 'bg-[#1D4ED8]', hover: 'hover:border-[#1D4ED8]' },
  { num: 'text-[#7C6238]', bar: 'bg-[#9A7B4F]', hover: 'hover:border-[#9A7B4F]' },
];

export function Process() {
  const [activeStepNumber, setActiveStepNumber] = useState('01');

  return (
    <section className="py-20 sm:py-24 bg-[#F6F8FB] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Delivery Methodology"
          eyebrowAccent="red"
          title="From Business Problem to Working Technology."
          highlightWord="Working Technology."
          description="Six structured phases taking workflows from discovery to live scale."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step, idx) => {
            const active = step.number === activeStepNumber;
            const palette = STEP_ACCENTS[idx % STEP_ACCENTS.length];
            return (
              <motion.button
                key={step.number}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setActiveStepNumber(step.number)}
                className={`relative overflow-hidden text-left rounded-xl p-6 border transition-all flex flex-col justify-between cursor-pointer ${
                  active
                    ? 'glossy-black text-white border-[#090A0D]'
                    : `bg-white text-[#090A0D] border-black/10 ${palette.hover}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] ${
                    active ? 'bg-white/40' : palette.bar
                  }`}
                />
                <div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`font-display text-3xl font-extrabold tabular-nums ${
                        active ? 'text-[#D6BE96]' : palette.num
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        active ? 'text-neutral-300' : 'text-[#64748B]'
                      }`}
                    >
                      Phase
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      active ? 'text-neutral-300' : 'text-[#475569]'
                    }`}
                  >
                    {step.summary}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t text-xs font-semibold ${
                    active
                      ? 'border-white/15 text-[#93C5FD]'
                      : 'border-black/10 text-[#1D4ED8]'
                  }`}
                >
                  Output: {step.deliverable}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';

const STEP_ACCENTS = [
  { num: 'text-[#04783A]', bar: 'bg-[#18F26A]', hover: 'hover:border-[#18F26A]' },
  { num: 'text-[#165DFF]', bar: 'bg-[#165DFF]', hover: 'hover:border-[#165DFF]' },
  { num: 'text-[#0284C7]', bar: 'bg-[#06B6D4]', hover: 'hover:border-[#06B6D4]' },
  { num: 'text-[#04783A]', bar: 'bg-[#18F26A]', hover: 'hover:border-[#18F26A]' },
  { num: 'text-[#526600]', bar: 'bg-[#E2FF1A]', hover: 'hover:border-[#C6E600]' },
  { num: 'text-[#6D28D9]', bar: 'bg-[#6D28D9]', hover: 'hover:border-[#6D28D9]' },
];

export function Process() {
  const [activeStepNumber, setActiveStepNumber] = useState('01');

  return (
    <section className="py-20 sm:py-24 bg-[#F3F7FC] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Delivery Methodology"
          eyebrowAccent="neon"
          title="From Business Problem to Working Technology."
          highlightWord="Working Technology."
          description="Six structured phases connecting business discovery, system design, iterative engineering, validation, and continuous optimization."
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
                    ? 'bg-[#111111] text-white border-[#111111] shadow-md'
                    : `bg-white text-[#111111] border-black/10 ${palette.hover}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[3px] ${palette.bar}`}
                />
                <div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`font-display text-3xl font-extrabold tabular-nums ${
                        active ? 'text-[#18F26A]' : palette.num
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        active ? 'text-neutral-300' : 'text-[#595959]'
                      }`}
                    >
                      Phase
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      active ? 'text-neutral-300' : 'text-[#4A4A4A]'
                    }`}
                  >
                    {step.summary}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t text-xs font-semibold ${
                    active
                      ? 'border-white/15 text-[#6EA8FF]'
                      : 'border-black/10 text-[#165DFF]'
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

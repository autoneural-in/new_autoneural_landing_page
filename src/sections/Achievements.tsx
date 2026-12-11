import { motion } from 'motion/react';
import { VERIFIED_STATS, type VerifiedStat } from '../data/company';
import { useCountUp } from '../hooks/useCountUp';
import { SectionHeader } from '../components/SectionHeader';

const STAT_HIGHLIGHT_COLORS = [
  'text-[#18F26A]',
  'text-[#38BDF8]',
  'text-[#E2FF1A]',
  'text-[#34D399]',
];

function StatCounterCard({ stat, index }: { stat: VerifiedStat; index: number }) {
  const { ref, value } = useCountUp(stat.targetNumber);
  const numberColor = STAT_HIGHLIGHT_COLORS[index % STAT_HIGHLIGHT_COLORS.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="py-6 sm:py-8 px-6 border-t sm:border-t-0 sm:border-l border-white/15 first:border-t-0 sm:first:border-l-0 flex flex-col justify-between"
    >
      <div>
        <div
          className={`font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums ${numberColor}`}
        >
          {value}
          {stat.suffix}
        </div>
        <h3 className="mt-3 font-display text-lg font-bold text-white">{stat.label}</h3>
      </div>
      <p className="mt-2 text-sm text-neutral-300 leading-relaxed">{stat.detail}</p>
    </motion.div>
  );
}

export function Achievements() {
  return (
    <section className="py-16 sm:py-24 bg-[#141519] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Verified Company Footprint"
          eyebrowAccent="red"
          title="Built to Solve. Engineered to Scale."
          highlightWord="Engineered to Scale."
          description="Published figures from AutoNeural Solutions Private Limited reflecting our core pillars, industry coverage, and active service portfolio."
        />

        <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.03] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_STATS.map((stat, idx) => (
            <StatCounterCard key={stat.id} stat={stat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

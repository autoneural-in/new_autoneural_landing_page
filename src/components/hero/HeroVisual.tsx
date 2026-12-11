import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Layers,
  Mic,
  Radio,
  ShieldCheck,
  Sparkles,
  TabletSmartphone,
  Users,
} from 'lucide-react';
import type { HeroSlideData } from '../../data/heroSlides';
import { FloatingElements } from './FloatingElements';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '../../utils/gsapSetup';

interface HeroVisualProps {
  slide: HeroSlideData;
}

const VOICE_WAVE_BARS = [
  { base: 14, peak: 34, color: 'bg-[#18F26A]', delay: 0 },
  { base: 20, peak: 42, color: 'bg-[#165DFF]', delay: 0.08 },
  { base: 12, peak: 28, color: 'bg-[#C6E600]', delay: 0.16 },
  { base: 24, peak: 44, color: 'bg-[#06B6D4]', delay: 0.24 },
  { base: 16, peak: 36, color: 'bg-[#18F26A]', delay: 0.32 },
  { base: 26, peak: 46, color: 'bg-[#165DFF]', delay: 0.12 },
  { base: 14, peak: 32, color: 'bg-[#C6E600]', delay: 0.2 },
  { base: 22, peak: 40, color: 'bg-[#06B6D4]', delay: 0.28 },
  { base: 18, peak: 38, color: 'bg-[#165DFF]', delay: 0.05 },
  { base: 12, peak: 30, color: 'bg-[#18F26A]', delay: 0.18 },
  { base: 22, peak: 44, color: 'bg-[#C6E600]', delay: 0.26 },
  { base: 14, peak: 26, color: 'bg-[#06B6D4]', delay: 0.14 },
];

export function HeroVisual({ slide }: HeroVisualProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const parallaxLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const layer = parallaxLayerRef.current;
    if (!stage || !layer || prefersReducedMotion()) return;

    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;

    ensureGsapRegistered();
    const xTo = gsap.quickTo(layer, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(layer, 'y', { duration: 0.55, ease: 'power3.out' });
    const rxTo = gsap.quickTo(layer, 'rotationY', { duration: 0.65, ease: 'power3.out' });
    const ryTo = gsap.quickTo(layer, 'rotationX', { duration: 0.65, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 14);
      yTo(ny * 12);
      rxTo(nx * 5);
      ryTo(-ny * 5);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rxTo(0);
      ryTo(0);
    };

    stage.addEventListener('mousemove', onMove);
    stage.addEventListener('mouseleave', onLeave);

    return () => {
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      style={{ perspective: '1100px' }}
      className="relative flex-1 rounded-2xl overflow-hidden border border-black/10 bg-white text-[#111111] shadow-[0_24px_60px_-28px_rgba(17,17,17,0.12)] min-h-[470px] sm:min-h-[520px] flex items-center justify-center p-5 sm:p-7"
    >
      <div className="absolute inset-0 ahex-grid-backdrop pointer-events-none" aria-hidden="true" />

      <div
        ref={parallaxLayerRef}
        className="relative z-10 w-full h-full flex items-center justify-center will-change-transform"
      >
        <AnimatePresence mode="wait">
          {slide.visualVariant === 'ai-core' ? (
            <motion.div
              key="ai-core"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative w-full h-[400px] sm:h-[430px] flex items-center justify-center"
            >
              <svg
                viewBox="0 0 500 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path d="M 85 65 Q 180 120 250 200" stroke="#18F26A" strokeOpacity="0.45" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <path d="M 415 65 Q 320 120 250 200" stroke="#165DFF" strokeOpacity="0.4" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <path d="M 70 200 L 250 200" stroke="#06B6D4" strokeOpacity="0.45" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <path d="M 430 200 L 250 200" stroke="#C6E600" strokeOpacity="0.6" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <path d="M 85 335 Q 180 280 250 200" stroke="#18F26A" strokeOpacity="0.45" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <path d="M 415 335 Q 320 280 250 200" stroke="#165DFF" strokeOpacity="0.4" strokeWidth="1.8" fill="none" strokeDasharray="5 5" />
                <circle r="4.5" fill="#18F26A">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M 85 65 Q 180 120 250 200" />
                </circle>
                <circle r="4.5" fill="#165DFF">
                  <animateMotion dur="2.9s" repeatCount="indefinite" path="M 415 65 Q 320 120 250 200" />
                </circle>
                <circle r="4.5" fill="#C6E600">
                  <animateMotion dur="3.1s" repeatCount="indefinite" path="M 85 335 Q 180 280 250 200" />
                </circle>
                <circle r="4.5" fill="#06B6D4">
                  <animateMotion dur="2.7s" repeatCount="indefinite" path="M 415 335 Q 320 280 250 200" />
                </circle>
              </svg>

              <FloatingElements variant="ai-core" />

              <div className="relative z-10 flex flex-col items-center">
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-3xl border border-[#18F26A]/55 hb-pulse-ring"
                  />
                  <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-3xl bg-white border-2 border-[#18F26A] shadow-[0_20px_40px_-14px_rgba(24,242,106,0.22)] flex flex-col items-center justify-center text-center px-3">
                    <span className="w-9 h-9 rounded-xl bg-[#E7FFF0] text-[#04783A] flex items-center justify-center mb-1.5">
                      <Sparkles className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-lg font-extrabold tracking-tight text-[#111111]">
                      AUTONEURAL
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#165DFF] mt-0.5">
                      AI CORE
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold tracking-wide text-[#111111] bg-[#F3F7FC] border border-black/10 px-3.5 py-1.5 rounded-lg shadow-xs">
                  Agents · Workflows · Custom Software
                </p>
              </div>
            </motion.div>
          ) : null}

          {slide.visualVariant === 'fanned-cases' ? (
            <motion.div
              key="fanned-cases"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="relative w-full h-[400px] sm:h-[430px] flex items-center justify-center"
            >
              <FloatingElements variant="fanned-cases" />

              <motion.div
                initial={{ opacity: 0, y: 120, rotate: 0, x: 0 }}
                animate={{ opacity: 0.96, y: 12, rotate: -7, x: -96 }}
                transition={{ duration: 0.72, ease: [0.2, 0.8, 0.2, 1] }}
                className="hidden sm:flex flex-col justify-between w-52 h-64 rounded-2xl bg-[#EEF3FF] text-[#111111] border border-[#165DFF]/25 p-4 shadow-lg absolute z-10"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#165DFF]">
                    Seafood Export
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#111111] tabular-nums mt-2">
                    68%
                  </p>
                  <p className="text-xs font-semibold text-[#333333] mt-1">
                    Fewer routine queries reaching team
                  </p>
                </div>
                <p className="text-[11px] text-[#595959] border-t border-black/10 pt-2">
                  WhatsApp Business · Live ERP
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 120, rotate: 0, x: 0 }}
                animate={{ opacity: 0.96, y: 12, rotate: 7, x: 96 }}
                transition={{ duration: 0.72, delay: 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                className="hidden sm:flex flex-col justify-between w-52 h-64 rounded-2xl bg-[#FCFFE0] text-[#111111] border border-[#C6E600]/65 p-4 shadow-lg absolute z-10"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#526600]">
                    Real Estate CRM
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#111111] tabular-nums mt-2">
                    &lt;60s
                  </p>
                  <p className="text-xs font-semibold text-[#333333] mt-1">
                    First response across all channels
                  </p>
                </div>
                <p className="text-[11px] text-[#595959] border-t border-black/10 pt-2">
                  Portals · Instagram · Web
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 140, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.76, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative z-20 w-64 sm:w-72 rounded-2xl bg-white text-[#111111] border border-[#18F26A]/65 p-5 shadow-[0_24px_50px_-14px_rgba(17,17,17,0.18)] space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-black/10">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#04783A]">
                    Verified Case
                  </span>
                  <span className="text-xs font-bold text-[#165DFF]">Healthcare AI</span>
                </div>
                <div>
                  <span className="font-display text-4xl font-extrabold text-[#111111] tabular-nums">
                    92%
                  </span>
                  <p className="text-sm font-bold text-[#111111] mt-1">
                    Supplier Invoices Auto-Matched
                  </p>
                  <p className="text-xs text-[#4A4A4A] mt-2 leading-relaxed">
                    Extracts email PDF line items, reconciles purchase orders, and queues only
                    genuine exceptions for finance review.
                  </p>
                </div>
                <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-[#165DFF]">
                  <span>Document AI + ERP</span>
                  <CheckCircle2 className="w-4 h-4 text-[#04783A]" aria-hidden="true" />
                </div>
              </motion.div>
            </motion.div>
          ) : null}

          {slide.visualVariant === 'erp-stack' ? (
            <motion.div
              key="erp-stack"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative w-full h-[400px] sm:h-[430px] flex flex-col justify-between py-2"
            >
              <svg
                viewBox="0 0 480 380"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 120 96 C 120 155, 240 135, 240 190"
                  stroke="#165DFF"
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <path
                  d="M 360 96 C 360 155, 240 135, 240 190"
                  stroke="#059669"
                  strokeOpacity="0.38"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <path
                  d="M 240 190 L 240 284"
                  stroke="#0284C7"
                  strokeOpacity="0.38"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <circle r="4.5" fill="#165DFF">
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M 120 96 C 120 155, 240 135, 240 190" />
                </circle>
                <circle r="4.5" fill="#18F26A">
                  <animateMotion dur="2.3s" repeatCount="indefinite" path="M 360 96 C 360 155, 240 135, 240 190" />
                </circle>
                <circle r="4.5" fill="#C6E600">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M 240 190 L 240 284" />
                </circle>
              </svg>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <motion.div
                  initial={{ opacity: 0, x: -34, rotate: -2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ delay: 0.08, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                  className="rounded-2xl bg-white border border-[#165DFF]/25 p-4 shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-lg bg-[#EEF3FF] text-[#165DFF] flex items-center justify-center">
                      <Users className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#165DFF] tabular-nums">
                      &lt;60s Route
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#111111] mt-2.5">
                    CRM Lead Engine
                  </p>
                  <p className="text-xs text-[#595959] mt-0.5">
                    Auto-scores web, portal &amp; social leads
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-black/5 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 0.92 }}
                      transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-[#165DFF] rounded-full"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 34, rotate: 2 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ delay: 0.16, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                  className="rounded-2xl bg-white border border-[#18F26A]/45 p-4 shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-lg bg-[#E7FFF0] text-[#04783A] flex items-center justify-center">
                      <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#04783A] tabular-nums">
                      6 hrs saved
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#111111] mt-2.5">
                    Live Fleet &amp; ERP Sync
                  </p>
                  <p className="text-xs text-[#595959] mt-0.5">
                    Unified dispatch, stock &amp; GST billing
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-black/5 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-[#18F26A] rounded-full"
                    />
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.24, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative z-20 mx-auto w-full max-w-sm rounded-2xl bg-white border-2 border-[#18F26A] px-5 py-3.5 shadow-xl hb-drift flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#F3F7FC] border border-black/10 text-[#165DFF] flex items-center justify-center">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
                      Unified Platform Bus
                    </p>
                    <p className="text-xs font-semibold text-[#111111]">
                      APIs · Webhooks · Role Permissions
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-[#04783A] bg-[#E7FFF0] px-2 py-1 rounded-md tabular-nums">
                  100% Sync
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative z-10 rounded-2xl bg-white border border-[#C6E600]/65 p-4 shadow-md flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[#FCFFE0] text-[#526600] flex items-center justify-center shrink-0">
                    <TabletSmartphone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#111111] truncate">
                      Shop-Floor Offline Inspection Portal
                    </p>
                    <p className="text-xs text-[#595959] truncate">
                      Photo capture · Instant defect escalation · Cloud DevOps
                    </p>
                  </div>
                </div>
                <span className="font-display text-sm font-extrabold text-[#526600] bg-[#FCFFE0] px-2.5 py-1 rounded-md tabular-nums shrink-0">
                  0 paper
                </span>
              </motion.div>
            </motion.div>
          ) : null}

          {slide.visualVariant === 'voice-intake' ? (
            <motion.div
              key="voice-intake"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-full max-w-md space-y-3.5"
            >
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45 }}
                className="rounded-2xl bg-white border border-black/10 p-4 shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative w-10 h-10 rounded-xl bg-[#18F26A] text-[#0A0E12] flex items-center justify-center shrink-0">
                      <Mic className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#111111]">
                        Voice AI &amp; Live Qualification
                      </p>
                      <p className="text-xs text-[#595959]">Speech AI · RAG Knowledge Grounding</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#04783A]">
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>24/7 Active</span>
                  </span>
                </div>

                <div
                  className="mt-4 h-11 rounded-xl bg-[#F3F7FC] border border-black/10 px-4 flex items-center justify-between gap-1.5"
                  aria-hidden="true"
                >
                  {VOICE_WAVE_BARS.map((bar, idx) => (
                    <motion.span
                      key={idx}
                      animate={{
                        height: [`${bar.base}px`, `${bar.peak}px`, `${bar.base}px`],
                      }}
                      transition={{
                        duration: 1.15,
                        repeat: Infinity,
                        delay: bar.delay,
                        ease: 'easeInOut',
                      }}
                      className={`w-1.5 rounded-full ${bar.color}`}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18, duration: 0.45 }}
                className="rounded-2xl bg-white border border-[#165DFF]/25 p-4 shadow-md relative overflow-hidden"
              >
                <div className="h-1 w-full rounded-full hb-shimmer mb-2.5" aria-hidden="true" />
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#165DFF] flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                    AutoNeural Agent Transcript
                  </span>
                  <span className="text-[#04783A] bg-[#E7FFF0] px-2 py-0.5 rounded">
                    High Intent
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#111111] mt-1.5 leading-relaxed">
                  &ldquo;Qualified dealer ERP scope, retrieved pricing band via RAG, and booked
                  Tuesday discovery slot.&rdquo;
                </p>
              </motion.div>

              <div className="grid grid-cols-2 gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.45 }}
                  className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-md flex items-center gap-3"
                >
                  <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
                    <circle cx="22" cy="22" r="18" stroke="#E5E7EB" strokeWidth="4" fill="none" />
                    <motion.circle
                      cx="22"
                      cy="22"
                      r="18"
                      stroke="#18F26A"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                      transform="rotate(-90 22 22)"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 0.94 }}
                      transition={{ duration: 1.1, delay: 0.35, ease: 'easeOut' }}
                    />
                  </svg>
                  <div>
                    <p className="font-display text-lg font-extrabold text-[#111111] tabular-nums leading-none">
                      94%
                    </p>
                    <p className="text-[11px] font-medium text-[#595959] mt-1">Match Accuracy</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.45 }}
                  className="rounded-2xl bg-[#EEF3FF] border border-[#165DFF]/25 p-3.5 shadow-md flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between text-[#165DFF]">
                    <Activity className="w-4 h-4" aria-hidden="true" />
                    <ShieldCheck className="w-4 h-4 text-[#04783A]" aria-hidden="true" />
                  </div>
                  <span className="mt-2 inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg bg-[#18F26A] text-[#0A0E12] text-xs font-extrabold hb-press">
                    Booked in CRM
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

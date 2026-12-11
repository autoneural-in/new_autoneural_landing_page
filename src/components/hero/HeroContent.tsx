import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { HeroSlideData } from '../../data/heroSlides';
import { AnimatedHeading } from '../AnimatedHeading';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '../../utils/gsapSetup';

interface HeroContentProps {
  slide: HeroSlideData;
}

export function HeroContent({ slide }: HeroContentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const eyebrow = el.querySelector<HTMLElement>('[data-hero-eyebrow]');
      const desc = el.querySelector<HTMLElement>('[data-hero-desc]');
      const ctas = el.querySelector<HTMLElement>('[data-hero-ctas]');
      const checks = el.querySelectorAll<HTMLElement>('[data-hero-check]');

      const tl = gsap.timeline();

      if (eyebrow) {
        tl.fromTo(
          eyebrow,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
        );
      }

      if (desc) {
        tl.fromTo(
          desc,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform' },
          0.26
        );
      }

      if (ctas) {
        tl.fromTo(
          ctas,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
          0.36
        );
      }

      if (checks.length) {
        tl.fromTo(
          checks,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.42
        );
      }
    }, el);

    return () => ctx.revert();
  }, [slide.id]);

  const highlightPhrase = slide.headlineLines[slide.accentLineIndex];

  return (
    <div ref={containerRef} key={slide.id} className="min-h-[390px] sm:min-h-[420px] flex flex-col justify-between">
      <div>
        <div className="overflow-hidden">
          <p
            data-hero-eyebrow
            className="text-xs font-semibold tracking-[0.14em] uppercase text-[#165DFF]"
          >
            {slide.eyebrow}
          </p>
        </div>

        <AnimatedHeading
          as="h1"
          lines={slide.headlineLines}
          highlightText={highlightPhrase}
          accentColor={slide.accentColor}
          triggerOnScroll={false}
          stagger={0.085}
          duration={0.72}
          delay={0.05}
          replayKey={slide.id}
          withUnderlineAccent
          className="mt-4 font-display text-[2.15rem] sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#111111]"
        />

        <p
          data-hero-desc
          className="mt-5 text-base sm:text-lg text-[#444444] leading-relaxed max-w-xl"
        >
          {slide.description}
        </p>

        <div data-hero-ctas className="mt-7 flex flex-wrap items-center gap-3.5">
          <a
            href={slide.primaryCtaHref}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF] shadow-xs"
          >
            <span>{slide.primaryCtaLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <a
            href={slide.secondaryCtaHref}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-black/20 bg-white text-[#111111] text-sm font-semibold hover:border-[#165DFF] hover:text-[#165DFF] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
          >
            <span>{slide.secondaryCtaLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#4A4A4A]">
        {slide.highlights.map((item, idx) => (
          <div key={item} data-hero-check className="flex items-start gap-2">
            <Check
              className={`w-4 h-4 mt-0.5 shrink-0 ${
                idx % 2 === 0 ? 'text-[#059669]' : 'text-[#165DFF]'
              }`}
              aria-hidden="true"
            />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

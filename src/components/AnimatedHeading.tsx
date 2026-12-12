import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '../utils/gsapSetup';

interface AnimatedHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  highlightText?: string;
  accentColor?: 'red' | 'blue' | 'neon';
  triggerOnScroll?: boolean;
  stagger?: number;
  duration?: number;
  delay?: number;
  replayKey?: string | number;
  withUnderlineAccent?: boolean;
}

export function AnimatedHeading({
  lines,
  as = 'h2',
  className = '',
  highlightText,
  accentColor = 'blue',
  triggerOnScroll = true,
  stagger = 0.09,
  duration = 0.72,
  delay = 0,
  replayKey,
  withUnderlineAccent = false,
}: AnimatedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const lineInners = el.querySelectorAll<HTMLElement>('[data-anim-line]');
      const underlineEl = el.querySelector<HTMLElement>('[data-anim-underline]');

      if (!lineInners.length) return;

      const animVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease: 'power3.out',
        clearProps: 'transform',
      };

      if (triggerOnScroll) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 92%',
          once: true,
        };
      }

      gsap.fromTo(
        lineInners,
        { yPercent: 108, opacity: 0 },
        animVars
      );

      if (underlineEl) {
        const underlineVars: gsap.TweenVars = {
          scaleX: 1,
          duration: 0.65,
          delay: delay + stagger * Math.max(lineInners.length - 1, 0) + 0.18,
          ease: 'power3.out',
        };
        if (triggerOnScroll) {
          underlineVars.scrollTrigger = {
            trigger: el,
            start: 'top 92%',
            once: true,
          };
        }
        gsap.fromTo(underlineEl, { scaleX: 0, transformOrigin: 'left center' }, underlineVars);
      }
    }, el);

    return () => ctx.revert();
  }, [delay, duration, replayKey, stagger, triggerOnScroll]);

  const highlightClass =
    accentColor === 'blue'
      ? 'bg-gradient-to-r from-[#090A0D] via-[#1E3A8A] to-[#2563EB] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#090A0D] via-[#334155] to-[#1D4ED8] bg-clip-text text-transparent';
  const darkHighlightClass =
    accentColor === 'blue'
      ? 'bg-gradient-to-r from-white via-[#BFDBFE] to-[#93C5FD] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#F5E6C8] via-[#D6BE96] to-white bg-clip-text text-transparent';
  const resolvedHighlight = className.includes('text-white') ? darkHighlightClass : highlightClass;

  const renderLineContent = (line: string) => {
    if (!highlightText || !line.includes(highlightText)) {
      return line;
    }

    const idx = line.indexOf(highlightText);
    const before = line.slice(0, idx);
    const after = line.slice(idx + highlightText.length);

    return (
      <>
        {before}
        <span className={`relative inline-block ${resolvedHighlight}`}>
          {highlightText}
          {withUnderlineAccent ? (
            <span
              data-anim-underline
              aria-hidden="true"
              className="block h-[3px] w-full rounded-full bg-gradient-to-r from-[#090A0D] via-[#1D4ED8] to-[#94A3B8] mt-1"
            />
          ) : null}
        </span>
        {after}
      </>
    );
  };

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span key={`${index}-${line}`} className="block overflow-hidden pb-[0.06em]">
          <span data-anim-line className="block will-change-transform">
            {renderLineContent(line)}
          </span>
        </span>
      ))}
    </Tag>
  );
}

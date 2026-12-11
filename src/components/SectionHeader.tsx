import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  description?: string;
  dark?: boolean;
  eyebrowAccent?: 'red' | 'blue' | 'neon';
}

export function SectionHeader({
  eyebrow,
  title,
  highlightWord,
  description,
  dark = false,
  eyebrowAccent = 'neon',
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const isBlue = eyebrowAccent === 'blue';
  const eyebrowColor = dark
    ? isBlue
      ? 'text-[#38BDF8]'
      : 'text-[#18F26A]'
    : isBlue
      ? 'text-[#0284C7]'
      : 'text-[#04783A]';
  const titleColor = dark ? 'text-white' : 'text-[#111111]';
  const descColor = dark ? 'text-neutral-300' : 'text-[#4B5563]';

  const highlightGradient = dark
    ? isBlue
      ? 'bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#18F26A] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#18F26A] via-[#22D3EE] to-[#E2FF1A] bg-clip-text text-transparent'
    : isBlue
      ? 'bg-gradient-to-r from-[#0284C7] via-[#06B6D4] to-[#059669] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#059669] via-[#0891B2] to-[#165DFF] bg-clip-text text-transparent';

  const barGradient = dark
    ? 'bg-gradient-to-r from-[#18F26A] via-[#22D3EE] to-[#E2FF1A]'
    : isBlue
      ? 'bg-gradient-to-r from-[#165DFF] via-[#06B6D4] to-[#18F26A]'
      : 'bg-gradient-to-r from-[#18F26A] via-[#06B6D4] to-[#165DFF]';

  useEffect(() => {
    const el = headerRef.current;
    if (!el || prefersReducedMotion()) return;

    const revealItems = Array.from(el.querySelectorAll<HTMLElement>('[data-sh-reveal]'));
    const bar = el.querySelector<HTMLElement>('[data-sh-bar]');
    if (!revealItems.length) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    let animated = false;
    gsap.set(revealItems, { yPercent: 100, opacity: 0 });
    if (bar) {
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    }

    const play = () => {
      if (animated) return;
      animated = true;
      const tl = gsap.timeline();
      tl.to(revealItems, {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      if (bar) {
        tl.to(
          bar,
          {
            scaleX: 1,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.4'
        );
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
            play();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' }
    );

    observer.observe(el);

    const onScrollCheck = () => {
      if (animated) return;
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
        play();
        observer.disconnect();
      }
    };
    window.addEventListener('scroll', onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
      gsap.killTweensOf(revealItems);
      if (bar) gsap.killTweensOf(bar);
    };
  }, []);

  let renderedTitle: React.ReactNode = title;
  if (highlightWord && title.includes(highlightWord)) {
    const [before, after] = title.split(highlightWord);
    renderedTitle = (
      <>
        {before}
        <span className={highlightGradient}>{highlightWord}</span>
        {after}
      </>
    );
  }

  return (
    <div ref={headerRef} className="max-w-3xl">
      <div className="overflow-hidden">
        <p
          data-sh-reveal
          className={`text-xs font-semibold tracking-[0.14em] uppercase ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      </div>
      <div className="overflow-hidden pb-1">
        <h2
          data-sh-reveal
          className={`mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.025em] leading-[1.12] text-balance ${titleColor}`}
        >
          {renderedTitle}
        </h2>
      </div>
      <div
        data-sh-bar
        aria-hidden="true"
        className={`mt-4 h-[3px] w-16 rounded-full ${barGradient}`}
      />
      {description ? (
        <div className="overflow-hidden">
          <p data-sh-reveal className={`mt-4 text-base sm:text-lg leading-relaxed ${descColor}`}>
            {description}
          </p>
        </div>
      ) : null}
    </div>
  );
}

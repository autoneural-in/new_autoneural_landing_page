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
  eyebrowAccent = 'blue',
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const isBlue = eyebrowAccent === 'blue';
  const eyebrowColor = dark
    ? isBlue
      ? 'text-[#93C5FD]'
      : 'text-[#D6BE96]'
    : isBlue
      ? 'text-[#1D4ED8]'
      : 'text-[#475569]';
  const titleColor = dark ? 'text-white' : 'text-[#090A0D]';
  const descColor = dark ? 'text-neutral-300' : 'text-[#475569]';

  const highlightGradient = dark
    ? isBlue
      ? 'bg-gradient-to-r from-white via-[#BFDBFE] to-[#60A5FA] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#F5E6C8] via-[#D6BE96] to-white bg-clip-text text-transparent'
    : isBlue
      ? 'bg-gradient-to-r from-[#090A0D] via-[#1E3A8A] to-[#1D4ED8] bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#090A0D] via-[#334155] to-[#1E3A8A] bg-clip-text text-transparent';

  const barGradient = dark
    ? 'bg-gradient-to-r from-white via-[#93C5FD] to-[#C5A46D]'
    : isBlue
      ? 'bg-gradient-to-r from-[#090A0D] via-[#1D4ED8] to-[#64748B]'
      : 'bg-gradient-to-r from-[#090A0D] via-[#334155] to-[#9A7B4F]';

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
          className={`text-xs font-semibold tracking-[0.16em] uppercase ${eyebrowColor}`}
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
        className={`mt-4 h-[2px] w-16 rounded-full ${barGradient}`}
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

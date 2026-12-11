import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = '',
  staggerSelector,
  stagger = 0.08,
  y = 26,
  duration = 0.62,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const targets = staggerSelector
      ? Array.from(el.querySelectorAll<HTMLElement>(staggerSelector))
      : [el];

    if (!targets.length) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    let animated = false;
    gsap.set(targets, { y, opacity: 0 });

    const play = () => {
      if (animated) return;
      animated = true;
      gsap.to(targets, {
        y: 0,
        opacity: 1,
        duration,
        delay,
        stagger: staggerSelector ? stagger : 0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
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
      gsap.killTweensOf(targets);
    };
  }, [delay, duration, stagger, staggerSelector, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

export function useCountUp(target: number, durationMs = 1100): {
  ref: React.RefObject<HTMLDivElement | null>;
  value: number;
} {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState<number>(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const start = performance.now();
        const step = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        setValue(0);
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return { ref, value };
}

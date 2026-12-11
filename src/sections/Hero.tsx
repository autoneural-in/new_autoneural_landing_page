import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/heroSlides';
import { getNextSlideIndex, getPrevSlideIndex } from '../utils/heroCarousel';
import { HeroContent } from '../components/hero/HeroContent';
import { HeroSliderControls } from '../components/hero/HeroSliderControls';
import { HeroVisual } from '../components/hero/HeroVisual';
import { prefersReducedMotion } from '../utils/gsapSetup';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => prefersReducedMotion());
  const [isInView, setIsInView] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => getNextSlideIndex(prev, totalSlides));
    setCycleKey((k) => k + 1);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => getPrevSlideIndex(prev, totalSlides));
    setCycleKey((k) => k + 1);
  }, [totalSlides]);

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index);
    setCycleKey((k) => k + 1);
  }, []);

  const effectivelyPaused = isPaused || !isInView;

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="AutoNeural capabilities showcase"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-black/10 ahex-grid-backdrop overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <HeroContent slide={activeSlide} />

            <HeroSliderControls
              totalSlides={totalSlides}
              activeIndex={activeIndex}
              isPaused={effectivelyPaused}
              cycleKey={cycleKey}
              onPrev={handlePrev}
              onNext={handleNext}
              onTogglePause={() => setIsPaused((prev) => !prev)}
              onSelectSlide={handleSelect}
              onSegmentComplete={handleNext}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <HeroVisual slide={activeSlide} />
          </div>
        </div>
      </div>
    </section>
  );
}

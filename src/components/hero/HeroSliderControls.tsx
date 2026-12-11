import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { formatSlideCounter } from '../../utils/heroCarousel';

interface HeroSliderControlsProps {
  totalSlides: number;
  activeIndex: number;
  isPaused: boolean;
  cycleKey: number;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
  onSelectSlide: (index: number) => void;
  onSegmentComplete: () => void;
}

export function HeroSliderControls({
  totalSlides,
  activeIndex,
  isPaused,
  cycleKey,
  onPrev,
  onNext,
  onTogglePause,
  onSelectSlide,
  onSegmentComplete,
}: HeroSliderControlsProps) {
  return (
    <div
      className={`mt-8 flex flex-wrap items-center gap-3 ${
        isPaused ? 'hb-carousel-paused' : ''
      }`}
      aria-label="Hero showcase controls"
    >
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous slide"
          className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:border-[#04783A] hover:bg-[#E7FFF0] hover:text-[#04783A] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          aria-pressed={isPaused}
          className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:border-[#165DFF] hover:bg-[#EEF3FF] hover:text-[#165DFF] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
        >
          {isPaused ? (
            <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next slide"
          className="w-10 h-10 rounded-full border border-black/15 bg-white text-[#111111] flex items-center justify-center hover:border-[#04783A] hover:bg-[#E7FFF0] hover:text-[#04783A] active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex-1 min-w-[140px] max-w-[260px] flex items-center gap-1.5"
        role="tablist"
        aria-label="Hero slide indicators"
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index === activeIndex;
          const isDone = index < activeIndex;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => onSelectSlide(index)}
              className="group relative h-6 flex-1 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF]"
            >
              <span className="block w-full h-[3px] rounded-full bg-black/15 overflow-hidden group-hover:h-[4px] transition-all">
                {isDone ? (
                  <span className="block w-full h-full bg-[#18F26A]" />
                ) : null}
                {isActive ? (
                  <span
                    key={`${activeIndex}-${cycleKey}`}
                    onAnimationEnd={onSegmentComplete}
                    className="block w-full h-full bg-gradient-to-r from-[#18F26A] via-[#06B6D4] to-[#E2FF1A] hb-seg-fill-active"
                  />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <span className="font-display text-xs font-bold tracking-wider text-[#555555] tabular-nums shrink-0">
        {formatSlideCounter(activeIndex, totalSlides)}
      </span>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Slide {
  src: string;
  alt: string;
}

interface HeroSlideshowProps {
  slides: Slide[];
  /** Milliseconds each slide stays on screen. */
  interval?: number;
}

export function HeroSlideshow({ slides, interval = 5000 }: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const multiple = count > 1;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  // Auto-advance, unless paused, only one slide, or the visitor prefers reduced motion.
  useEffect(() => {
    if (!multiple || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [multiple, paused, count, interval]);

  if (count === 0) return null;

  return (
    <div
      className="relative w-full aspect-[16/9] bg-brand-black overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Gym photos"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={slides[index].src}
          src={slides[index].src}
          alt={slides[index].alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {multiple && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous photo"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 h-11 w-11 md:h-12 md:w-12 inline-flex items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm border border-white/20 hover:bg-brand-accent hover:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next photo"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 h-11 w-11 md:h-12 md:w-12 inline-flex items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm border border-white/20 hover:bg-brand-accent hover:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index}
                className={cn(
                  'h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-accent',
                  i === index ? 'w-8 bg-brand-accent' : 'w-2.5 bg-white/60 hover:bg-white'
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

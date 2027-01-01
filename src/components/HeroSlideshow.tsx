import { ReactNode, useCallback, useEffect, useState } from 'react';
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
  /** Sizing classes for the container (height / aspect ratio). */
  className?: string;
  /** Image fit mode: 'cover' for full-bleed hero backgrounds, 'contain' for uncropped frames. */
  imageFit?: 'cover' | 'contain';
  /** Content layered above the photos (headline, buttons...). */
  children?: ReactNode;
}

export function HeroSlideshow({
  slides,
  interval = 6000,
  className,
  imageFit = 'cover',
  children,
}: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const multiple = count > 1;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  // Always auto-rotate. The timer restarts after any manual change, so clicking
  // an arrow or dot never stops the slideshow.
  useEffect(() => {
    if (!multiple) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [multiple, index, count, interval]);

  if (count === 0) return null;

  return (
    <div
      className={cn('relative w-full bg-brand-black overflow-hidden', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Gym photos"
    >
      {/* Photos: cross-fade */}
      <AnimatePresence initial={false}>
        <motion.img
          key={slides[index].src}
          src={slides[index].src}
          alt={slides[index].alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className={cn(
            'absolute inset-0 w-full h-full object-center',
            imageFit === 'contain' ? 'object-contain' : 'object-cover'
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* Hero content */}
      {children && <div className="absolute inset-0 z-20">{children}</div>}

      {multiple && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous photo"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 md:h-12 md:w-12 inline-flex items-center justify-center rounded-full bg-brand-obsidian/65 text-white backdrop-blur-md border border-white/20 hover:bg-white hover:text-brand-obsidian hover:border-white focus:outline-none focus:ring-2 focus:ring-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next photo"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 h-11 w-11 md:h-12 md:w-12 inline-flex items-center justify-center rounded-full bg-brand-obsidian/65 text-white backdrop-blur-md border border-white/20 hover:bg-white hover:text-brand-obsidian hover:border-white focus:outline-none focus:ring-2 focus:ring-white transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-obsidian/55 backdrop-blur-md border border-white/10">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer',
                  i === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/80'
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

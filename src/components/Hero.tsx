import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FLORENCE_ASSETS } from '../data/assets';
import type { MainCategoryId } from '../data/categories';

interface HeroProps {
  onExploreMenu: (targetTab?: MainCategoryId) => void;
  onExploreAbout: () => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  ctaLabel: string;
  targetTab: MainCategoryId;
  desktopBanner: { src: string; alt: string };
  mobileBanner: { src: string; alt: string };
  backdropGradient: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'coffee-signature',
    eyebrow: 'FLORENCE COFFEE HOUSE',
    headlineTop: 'قهوه‌های فلورانس',
    headlineAccent: 'طعم آرامش در هر فنجان',
    ctaLabel: 'مشاهده منوی کافه',
    targetTab: 'all',
    desktopBanner: {
      src: FLORENCE_ASSETS.heroGreenWallBanner,
      alt: 'لاته سرامیکی داغ با بخار لطیف و چیزکیک پسته روی میز چوبی در کنار پنجره‌های آفتاب‌گیر و دیوار سبز کافه فلورانس',
    },
    mobileBanner: {
      src: FLORENCE_ASSETS.heroSlideSignature,
      alt: 'لاته سرامیکی داغ و چیزکیک پسته روی میز چوبی کافه فلورانس',
    },
    backdropGradient:
      'linear-gradient(125deg, #162B22 0%, #1F392E 52%, #244033 100%)',
  },
  {
    id: 'cheesecake-collection',
    eyebrow: 'FLORENCE PATISSERIE',
    headlineTop: 'چیزکیک‌های فلورانس',
    headlineAccent: 'دست‌ساز، لطیف و روزپخت',
    ctaLabel: 'مشاهده چیزکیک‌ها',
    targetTab: 'cheesecakes',
    desktopBanner: {
      src: FLORENCE_ASSETS.heroCheesecakesGreenWall,
      alt: 'چیزکیک بلوبری، چیزکیک پسته و چیزکیک شکلاتی کنار هم روی میز چوبی در کنار پنجره و دیوار سبز کافه فلورانس',
    },
    mobileBanner: {
      src: FLORENCE_ASSETS.heroSlideCheesecakesMobile,
      alt: 'سه برش چیزکیک بلوبری، پسته و شکلاتی روی میز چوبی کافه فلورانس',
    },
    backdropGradient:
      'linear-gradient(125deg, #162B22 0%, #1F392E 52%, #244033 100%)',
  },
  {
    id: 'drinks-craft',
    eyebrow: 'FLORENCE BARISTA BAR',
    headlineTop: 'نوشیدنی‌های خاص و خوشمزه',
    headlineAccent: 'تازه، متوازن و به‌یادماندنی',
    ctaLabel: 'مشاهده نوشیدنی‌ها',
    targetTab: 'drinks',
    desktopBanner: {
      src: FLORENCE_ASSETS.heroDrinksGreenWall,
      alt: 'چای اصیل دم‌کرده، آیس کارامل لاته و ماچا لاته کنار هم روی میز چوبی در کنار پنجره و دیوار سبز کافه فلورانس',
    },
    mobileBanner: {
      src: FLORENCE_ASSETS.heroSlideDrinksMobile,
      alt: 'چای اصیل، آیس کارامل لاته و ماچا لاته روی میز چوبی کافه فلورانس',
    },
    backdropGradient:
      'linear-gradient(125deg, #162B22 0%, #1F392E 52%, #244033 100%)',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreMenu }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const justSwipedRef = useRef(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const finishSwipe = useCallback(
    (endX: number, endY: number) => {
      const start = dragStartRef.current;
      if (!start) return;
      dragStartRef.current = null;

      const dx = endX - start.x;
      const dy = endY - start.y;

      // Require clear horizontal drag/swipe (>= 36px and primarily horizontal)
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 0.9) {
        justSwipedRef.current = true;
        window.setTimeout(() => {
          justSwipedRef.current = false;
        }, 160);

        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    },
    [goNext, goPrev]
  );

  useEffect(() => {
    const handleWindowPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' && dragStartRef.current) {
        finishSwipe(e.clientX, e.clientY);
      }
    };
    const handleWindowPointerCancel = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') {
        dragStartRef.current = null;
      }
    };
    const handleWindowTouchEnd = (e: TouchEvent) => {
      if (dragStartRef.current && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        finishSwipe(touch.clientX, touch.clientY);
      }
    };
    const handleTouchCancel = () => {
      dragStartRef.current = null;
    };

    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerCancel);
    window.addEventListener('touchend', handleWindowTouchEnd);
    window.addEventListener('touchcancel', handleTouchCancel);

    return () => {
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerCancel);
      window.removeEventListener('touchend', handleWindowTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, [finishSwipe]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slideCount]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      dragStartRef.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (justSwipedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      id="hero-section"
      aria-label="بنر اصلی کافه فلورانس"
      className="relative pt-[64px] transition-colors duration-300 sm:pt-[72px] lg:pt-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-3 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-8 lg:px-8 lg:pt-6 lg:pb-10">
        {/* Inset Rounded Panoramic Banner Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onPointerDown={handlePointerDown}
          onTouchStart={handleTouchStart}
          onClickCapture={handleClickCapture}
          className="group relative min-h-[390px] cursor-grab touch-pan-y select-none overflow-hidden rounded-[20px] shadow-[0_22px_54px_rgba(14,34,26,0.22)] active:cursor-grabbing sm:min-h-[420px] md:min-h-[340px] lg:min-h-[400px] lg:rounded-[24px] xl:min-h-[440px]"
          style={{ background: activeSlide.backdropGradient }}
        >
          {/* Subtle Ambient Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.04)_0%,transparent_58%)]"
          />

          {/* Top-Left Minimal Carousel Indicators (Matching Reference) */}
          <div
            className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 rounded-full bg-[#0D211A]/38 px-2 py-1.5 backdrop-blur-[3px] sm:top-5 sm:left-5 md:bg-transparent md:p-0 md:backdrop-blur-none"
            role="tablist"
            aria-label="اسلایدهای بنر اصلی"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`نمایش اسلاید ${slide.headlineTop}`}
                  onClick={() => {
                    setDirection(idx >= activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'w-7 bg-white shadow-sm'
                      : 'w-2 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>

          {/* Animated Slide Content */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSlide.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * -22 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * 22 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid min-h-[390px] grid-cols-1 items-center sm:min-h-[420px] md:min-h-[340px] md:grid-cols-12 lg:min-h-[400px] xl:min-h-[440px]"
            >
              {/* Unified Scene Across All Slides: Faded tabletop photo on mobile (<md), Full-bleed green-wall café photo on desktop/tablet (md+) */}
              <>
                {/* Mobile (<md): Centered tabletop scene fading smoothly into emerald */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[58%] overflow-hidden md:hidden"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.45) 82%, transparent 100%)',
                  }}
                >
                  <img
                    src={activeSlide.mobileBanner.src}
                    alt={activeSlide.mobileBanner.alt}
                    width={640}
                    height={412}
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_70%]"
                  />
                </div>

                {/* Desktop / Tablet (md+): Pure full-bleed real green-wall café photograph untouched */}
                <div className="pointer-events-none hidden md:block md:absolute md:inset-0 md:overflow-hidden">
                  <img
                    src={activeSlide.desktopBanner.src}
                    alt={activeSlide.desktopBanner.alt}
                    width={1376}
                    height={768}
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_94%]"
                  />
                </div>
              </>

              {/* RIGHT Zone (RTL Start): Clean High-Impact Copy Positioned Over the Dark-Green Café Wall */}
              <div className="relative z-10 order-2 flex flex-col items-center self-end px-5 pt-[210px] pb-6 text-center sm:px-6 sm:pt-[235px] sm:pb-7 md:order-1 md:col-span-5 md:items-start md:self-center md:py-10 md:pt-10 md:pr-10 md:pb-12 md:pl-4 md:text-right lg:col-span-5 lg:pr-14 xl:pr-16">
                <span
                  dir="ltr"
                  className="font-editorial-en mb-1.5 text-[10.5px] font-semibold tracking-[0.22em] text-white/85 uppercase not-italic drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] sm:mb-2 sm:text-xs md:mb-3 md:tracking-[0.26em] lg:text-sm"
                >
                  {activeSlide.eyebrow}
                </span>

                <h1 className="font-display-fa text-[1.55rem] leading-[1.24] font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[1.95rem] md:text-[2rem] md:leading-[1.28] lg:text-[2.65rem] xl:text-[3.1rem]">
                  {activeSlide.headlineTop}
                </h1>

                <p className="font-display-fa mt-1 text-[1.05rem] leading-[1.32] font-bold text-[#66E0A3] drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] sm:mt-1.5 sm:text-[1.3rem] md:text-[1.3rem] md:leading-[1.35] lg:mt-2 lg:text-[1.75rem] xl:text-[2rem]">
                  {activeSlide.headlineAccent}
                </p>

                <button
                  type="button"
                  onClick={() => onExploreMenu(activeSlide.targetTab)}
                  className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full bg-white px-6 py-2 text-[13px] font-bold whitespace-nowrap text-[#123628] shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EDF5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66E0A3] sm:mt-5 sm:min-h-[44px] sm:px-7 sm:py-2.5 sm:text-[13.5px] md:mt-6 lg:min-h-[48px] lg:px-9 lg:text-sm"
                >
                  {activeSlide.ctaLabel}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

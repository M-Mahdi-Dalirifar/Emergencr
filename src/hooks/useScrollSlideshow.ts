import { useCallback, useEffect, useRef, useState } from 'react';

interface UseScrollSlideshowOptions {
  totalSlides: number;
}

/**
 * قلاب اسلایدشوی مبتنی بر اسکرول طبیعی + قابلیت پرش نرم با کلیک (Scroll + Click Synced Slideshow)
 */
export function useScrollSlideshow({ totalSlides }: UseScrollSlideshowOptions) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (totalSlides <= 1) return;

    let rafId = 0;

    const updateFromScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      // Account for sticky 64px top header (top-16)
      const stickyOffset = 64;
      const rect = el.getBoundingClientRect();
      const stageHeight = Math.max(1, window.innerHeight - stickyOffset);
      const scrollableDistance = el.offsetHeight - stageHeight;

      if (scrollableDistance <= 0) {
        setProgress(0);
        setActiveIndex(0);
        return;
      }

      const raw = (stickyOffset - rect.top) / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);

      const nextIdx = Math.min(
        totalSlides - 1,
        Math.floor(clamped * totalSlides)
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [totalSlides]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = containerRef.current;
      if (!el || totalSlides <= 1) return;

      const clampedIndex = Math.max(0, Math.min(totalSlides - 1, index));
      const stickyOffset = 64;
      const stageHeight = Math.max(1, window.innerHeight - stickyOffset);
      const scrollableDistance = Math.max(0, el.offsetHeight - stageHeight);
      const containerTop = el.getBoundingClientRect().top + window.scrollY;

      // Aim comfortably inside the target slice so activeIndex lands reliably on clampedIndex
      const sliceFraction = (clampedIndex + 0.35) / totalSlides;
      const targetScrollTop = containerTop - stickyOffset + sliceFraction * scrollableDistance;

      window.scrollTo({
        top: targetScrollTop,
        behavior: 'smooth',
      });
    },
    [totalSlides]
  );

  return {
    containerRef,
    activeIndex,
    progress,
    scrollToSlide,
  };
}

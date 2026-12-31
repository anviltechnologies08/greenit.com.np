import { useEffect, useState } from 'react';
import {
  advanceHeroPlaylist,
  createInitialHeroPlaylist,
  getUpcomingSlideIndex,
  type HeroMotionVariant,
  type HeroSlide,
} from '../utils/heroCarousel';

interface HeroBackgroundSlideshowProps {
  slides: readonly HeroSlide[];
  intervalMs?: number;
}

const MOTION_CLASS_BY_VARIANT: Record<HeroMotionVariant, string> = {
  'zoom-in-right': 'hero-ken-burns-right',
  'zoom-in-left': 'hero-ken-burns-left',
  'zoom-in-up': 'hero-ken-burns-up',
  'zoom-in-center': 'hero-ken-burns-center',
};

export function HeroBackgroundSlideshow({
  slides,
  intervalMs = 6500,
}: HeroBackgroundSlideshowProps) {
  const [playlist, setPlaylist] = useState(() =>
    createInitialHeroPlaylist(slides.length)
  );
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [isVisible, setIsVisible] = useState(true);

  // Pause rotation when browser tab is hidden to avoid burst transitions on return
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Preload upcoming slide in the shuffled queue so crossfades never stall
  useEffect(() => {
    const upcomingIndex = getUpcomingSlideIndex(playlist, slides.length);
    if (upcomingIndex === null) return;
    const nextSlide = slides[upcomingIndex];
    if (!nextSlide) return;

    const preloader = new Image();
    preloader.referrerPolicy = 'no-referrer';
    preloader.src = nextSlide.src;
  }, [playlist, slides]);

  // Rotate automatically through the randomized queue
  useEffect(() => {
    if (slides.length <= 1 || !isVisible) return;

    const timerId = window.setInterval(() => {
      setPlaylist((current) => advanceHeroPlaylist(current, slides.length));
    }, intervalMs);

    return () => window.clearInterval(timerId);
  }, [slides.length, intervalMs, isVisible]);

  const activeSlide = slides[playlist.activeIndex] ?? slides[0];
  const previousSlide =
    playlist.previousIndex !== null ? slides[playlist.previousIndex] : null;

  if (!activeSlide) {
    return null;
  }

  // Keep a stable React key per slide instance (`slide-slot-${uid}`) so the
  // outgoing slide never remounts or snaps its Ken Burns transform while the
  // incoming slide crossfades smoothly over it.
  const activeUid = playlist.transitionCount;
  const previousUid = playlist.transitionCount - 1;

  const renderedLayers = [
    ...(previousSlide &&
    previousSlide.id !== activeSlide.id &&
    !failedSrcs[previousSlide.src]
      ? [{ uid: previousUid, slide: previousSlide, isActive: false }]
      : []),
    ...(!failedSrcs[activeSlide.src]
      ? [{ uid: activeUid, slide: activeSlide, isActive: true }]
      : []),
  ];

  return (
    <div
      aria-hidden="true"
      data-testid="hero-bg-slideshow"
      data-active-slide={activeSlide.id}
      data-slide-index={playlist.activeIndex}
      data-transition-count={playlist.transitionCount}
      className="pointer-events-none select-none absolute inset-0 z-0 isolate overflow-hidden bg-[#E7F2EC]"
    >
      {renderedLayers.map(({ uid, slide, isActive }) => (
        <div
          key={`slide-slot-${uid}`}
          className={`absolute inset-0 ${
            isActive
              ? uid > 0
                ? 'z-10 hero-slide-layer-enter'
                : 'z-10'
              : 'z-0'
          }`}
        >
          <img
            src={slide.src}
            alt=""
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [slide.src]: true }))
            }
            className={`h-full w-full object-cover ${slide.objectPosition} ${MOTION_CLASS_BY_VARIANT[slide.motionVariant]}`}
          />
        </div>
      ))}
    </div>
  );
}

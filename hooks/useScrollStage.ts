import { useEffect, type RefObject } from 'react';

// Keep this query in sync with the pinned project and award layouts.
const stageQuery = '(min-width: 58rem) and (min-height: 40rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export const clampUnit = (value: number) => Math.max(0, Math.min(1, value));
export const smoothStep = (value: number) => {
  const t = clampUnit(value);
  return t * t * (3 - 2 * t);
};

export function useScrollStage(
  trackRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  draw: (stage: HTMLElement, progress: number) => void,
) {
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const media = window.matchMedia(stageQuery);
    let stop = () => {};
    const configure = () => {
      stop();
      if (!media.matches) return;

      let frame = 0;
      let top = 0;
      let travel = 1;
      let visible = false;
      let previous = -1;
      const paint = () => {
        frame = 0;
        const progress = clampUnit((top - track.getBoundingClientRect().top) / travel);
        if (progress === previous) return;
        draw(stage, progress);
        previous = progress;
      };
      const queue = () => { if (visible && !frame) frame = requestAnimationFrame(paint); };
      const measure = () => {
        top = parseFloat(getComputedStyle(stage).top) || 0;
        travel = Math.max(1, track.offsetHeight - stage.offsetHeight);
        queue();
      };
      const resize = new ResizeObserver(measure);
      resize.observe(track);
      resize.observe(stage);
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          window.addEventListener('scroll', queue, { passive: true });
          queue();
        } else {
          window.removeEventListener('scroll', queue);
        }
      }, { rootMargin: '96px' });
      visibility.observe(track);
      measure();
      stop = () => {
        resize.disconnect();
        visibility.disconnect();
        window.removeEventListener('scroll', queue);
        cancelAnimationFrame(frame);
      };
    };
    configure();
    media.addEventListener('change', configure);
    return () => {
      stop();
      media.removeEventListener('change', configure);
    };
  }, [draw, trackRef, stageRef]);
}

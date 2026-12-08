import { useEffect, useRef } from 'react';
import './cursor.css';

const finePointer = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)';
const nativeControls = 'input, textarea, select, iframe, dialog[open], [contenteditable]:not([contenteditable="false"]), [data-cursor="native"], :disabled';
const interactive = 'a[href], button, summary, [role="button"], [role="link"]';

function pointerMode(target: Element) {
  // Read the nearest interactive surface so links inside case studies keep their own affordance.
  const surface = target.closest(`${interactive}, [data-cursor], img, [draggable="true"]`);
  if (!surface) return 'default';
  if (surface.matches('[draggable="true"], [data-cursor="drag"]')) return 'drag';
  if (surface.matches('[data-cursor="project"]') || surface.matches('img') && surface.closest('[data-cursor="project"]')) return 'project';
  if (surface.matches('img, [data-cursor="image"], [data-cursor="view"]')) return 'image';
  if (surface.matches('button, summary, [role="button"]')) return 'button';
  return 'link';
}

const CustomCursor = () => {
  const dotRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const trail = trailRef.current;
    const layer = layerRef.current;
    if (!dot || !trail || !layer) return;

    const root = document.documentElement;
    const preference = window.matchMedia(finePointer);
    let visible = false;
    let frame = 0;
    let x = 0, y = 0, trailX = 0, trailY = 0;
    let magnet: HTMLElement | null = null;

    const clearMagnet = () => {
      magnet?.style.removeProperty('--magnet-x');
      magnet?.style.removeProperty('--magnet-y');
      magnet = null;
    };

    const hide = () => {
      visible = false;
      root.removeAttribute('data-workstation-cursor');
      cancelAnimationFrame(frame);
      frame = 0;
      clearMagnet();
    };

    const drawTrail = () => {
      const dx = x - trailX;
      const dy = y - trailY;
      const settled = Math.abs(dx) + Math.abs(dy) < .4;
      trailX += settled ? dx : dx * .38;
      trailY += settled ? dy : dy * .38;
      trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      trail.toggleAttribute('data-moving', Math.abs(dx) + Math.abs(dy) > 5);
      frame = settled ? 0 : requestAnimationFrame(drawTrail);
    };

    const styleTarget = (target: Element) => {
      const mode = pointerMode(target);
      if (layer.dataset.mode !== mode) layer.dataset.mode = mode;
      const hint = target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') ?? '';
      if (dot.dataset.hint !== hint) dot.dataset.hint = hint;
      dot.toggleAttribute('data-flip-x', x > window.innerWidth - 110);
      dot.toggleAttribute('data-flip-y', y > window.innerHeight - 40);
      const nextMagnet = target.closest<HTMLElement>('[data-magnetic]');
      if (magnet !== nextMagnet) {
        clearMagnet();
        magnet = nextMagnet;
      }
      if (magnet) {
        const bounds = magnet.getBoundingClientRect();
        const offsetX = Math.max(-3, Math.min(3, (x - bounds.left - bounds.width / 2) * .12));
        const offsetY = Math.max(-3, Math.min(3, (y - bounds.top - bounds.height / 2) * .12));
        magnet.style.setProperty('--magnet-x', offsetX + 'px');
        magnet.style.setProperty('--magnet-y', offsetY + 'px');
      }
    };

    const move = (event: PointerEvent) => {
      const target = event.target;
      if (!preference.matches || event.pointerType !== 'mouse' || !(target instanceof Element)
        || target.closest(nativeControls) || (event.buttons !== 0 && !target.closest(interactive))) {
        hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        trailX = x;
        trailY = y;
        root.setAttribute('data-workstation-cursor', '');
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      styleTarget(target);
      if (!frame) drawTrail();
    };

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget || event.relatedTarget instanceof HTMLIFrameElement) hide();
    };
    const onScroll = () => {
      if (!visible) return;
      const target = document.elementFromPoint(x, y);
      if (target && !target.closest(nativeControls)) styleTarget(target);
      else hide();
    };

    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener('pointermove', move, options);
    window.addEventListener('pointerdown', move, options);
    window.addEventListener('pointerout', leave, options);
    window.addEventListener('scroll', onScroll, { ...options, capture: true });
    window.addEventListener('blur', hide, options);
    window.addEventListener('keydown', hide, options);
    window.addEventListener('dragstart', hide, options);
    document.addEventListener('visibilitychange', hide, options);
    preference.addEventListener('change', () => {
      if (!preference.matches) hide();
    }, options);
    return () => {
      listeners.abort();
      hide();
    };
  }, []);

  return (
    <div className="workstation-cursor" ref={layerRef} aria-hidden="true">
      <span className="workstation-cursor__dot" ref={dotRef}>
        <svg className="cursor-flower" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <g className="cursor-petals">
            {[0, 60, 120, 180, 240, 300].map(angle => (
              <path key={angle} transform={`rotate(${angle} 18 18)`} d="M18 17 C12 14 11 4 15.6 2.7 C21 .8 24 11.5 18 17Z" />
            ))}
          </g>
          <circle cx="18" cy="18" r="4.2" fill="#efb35a" stroke="#203d2c" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="workstation-cursor__trail" ref={trailRef} />
    </div>
  );
};

export default CustomCursor;

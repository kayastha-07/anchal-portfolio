import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Rotate3d } from 'lucide-react';

const columns = 51;
const rows = 37;
const mesh = Array.from({ length: rows * columns }, (_, i) => {
  const x = 2 * (i % columns) / (columns - 1) - 1;
  const z = 1.55 * Math.floor(i / columns) / (rows - 1) - .775;
  const peak = (cx: number, cz: number, spread: number) =>
    Math.exp(-spread * ((x - cx) ** 2 + 1.35 * (z - cz) ** 2));
  const elevation = .86 * peak(-.27, -.11, 9) + .49 * peak(.38, .08, 15)
    + .075 * peak(0, 0, 2) * Math.cos(9 * x - 4 * z);
  return { x, z, elevation };
});

const TerrainPlot = ({ children }: { children: ReactNode }) => {
  const control = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [staticOnly, setStaticOnly] = useState(false);

  useEffect(() => {
    const button = control.current;
    const surface = canvas.current;
    const ctx = surface?.getContext('2d');
    if (!button || !surface) return;
    if (!ctx) {
      setStaticOnly(true);
      return;
    }

    const preferences = window.matchMedia('(prefers-reduced-motion: reduce)');
    const projected = new Float32Array(mesh.length * 2);
    let width = 0, height = 0;
    let target = -.31;
    let angle = preferences.matches ? target : -.66;
    let visible = true;
    let frame = 0;
    let previousFrame = 0;
    let dragStart = 0, dragAngle = 0;
    let dragging = false, moved = false;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width * .39, height * .78);
      const cos = Math.cos(angle), sin = Math.sin(angle);
      for (let i = 0; i < mesh.length; i++) {
        const { x, z, elevation } = mesh[i];
        const depth = z * cos - x * sin;
        const perspective = 1 + depth * .065;
        projected[i * 2] = width * .51 + (x * cos + z * sin) * scale * perspective;
        projected[i * 2 + 1] = height * .70 + (depth * .38 - elevation * .92) * scale * perspective;
      }
      const ink = ctx.createLinearGradient(0, height * .08, 0, height * .98);
      ink.addColorStop(0, '#e6ffe8');
      ink.addColorStop(.38, '#afedb9');
      ink.addColorStop(1, '#417d61');

      // Paint far strips first. Each opaque strip hides the wireframe behind it.
      for (let row = 0; row < rows - 1; row++) {
        const start = row * columns;
        ctx.beginPath();
        ctx.moveTo(projected[start * 2], projected[start * 2 + 1]);
        for (let col = 1; col < columns; col++) {
          const i = 2 * (start + col);
          ctx.lineTo(projected[i], projected[i + 1]);
        }
        for (let col = columns - 1; col >= 0; col--) {
          const i = 2 * (start + columns + col);
          ctx.lineTo(projected[i], projected[i + 1]);
        }
        ctx.closePath();
        ctx.fillStyle = '#152b22';
        ctx.fill();
        ctx.lineWidth = .83;
        ctx.strokeStyle = ink;
        ctx.stroke();

        ctx.beginPath();
        for (let col = 0; col < columns; col += 2) {
          const i = 2 * (start + col), j = i + columns * 2;
          ctx.moveTo(projected[i], projected[i + 1]);
          ctx.lineTo(projected[j], projected[j + 1]);
        }
        ctx.lineWidth = .54;
        ctx.strokeStyle = '#749d7e';
        ctx.stroke();
      }
    }

    function render(time: number) {
      frame = 0;
      if (!visible || width === 0) return;
      const elapsed = previousFrame ? Math.min(time - previousFrame, 48) : 16;
      previousFrame = time;
      const delta = target - angle;
      const settled = preferences.matches || Math.abs(delta) < .0005;
      angle += settled ? delta : delta * (1 - Math.exp(-elapsed / 125));
      draw();
      if (!settled) frame = requestAnimationFrame(render);
      else previousFrame = 0;
    }

    const requestDraw = () => { if (visible && !frame) frame = requestAnimationFrame(render); };
    const resize = () => {
      width = button.clientWidth;
      height = button.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestDraw();
    };
    const turn = (next: number) => {
      target = Math.max(-.95, Math.min(.95, next));
      requestDraw();
    };
    const down = (event: PointerEvent) => {
      moved = false;
      if (event.button !== 0 || event.pointerType !== 'mouse') return;
      dragging = true;
      dragStart = event.clientX;
      dragAngle = target;
      button.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const distance = event.clientX - dragStart;
      if (Math.abs(distance) > 3) moved = true;
      turn(dragAngle + distance / Math.max(width, 1) * 2.7);
    };
    const up = () => { dragging = false; };
    const click = () => {
      if (!moved) turn(target >= .65 ? -.66 : target + .42);
      moved = false;
    };
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      turn(target + (event.key === 'ArrowLeft' ? -.12 : .12));
    };
    const bounds = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestDraw();
      else { cancelAnimationFrame(frame); frame = 0; previousFrame = 0; }
    });
    button.dataset.rendered = 'true';
    resize();
    bounds.observe(button);
    visibility.observe(button);
    const events = new AbortController();
    const options = { signal: events.signal };
    button.addEventListener('pointerdown', down, options);
    button.addEventListener('pointermove', move, options);
    button.addEventListener('lostpointercapture', up, options);
    button.addEventListener('pointercancel', up, options);
    button.addEventListener('pointerup', up, options);
    button.addEventListener('click', click, options);
    button.addEventListener('keydown', key, options);
    preferences.addEventListener('change', requestDraw, options);
    return () => {
      events.abort();
      bounds.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      delete button.dataset.rendered;
    };
  }, []);

  if (staticOnly) {
    return <div className="terrain-view" role="img" aria-label="Wireframe terrain">
      <span className="terrain-view__fallback" aria-hidden="true">{children}</span>
    </div>;
  }

  return (
    <button type="button" ref={control} className="terrain-view" data-cursor="drag" data-cursor-label="Orbit"
      aria-label="Orbit terrain. Click, drag, or use the left and right arrow keys.">
      <span className="terrain-view__fallback" aria-hidden="true">{children}</span>
      <canvas ref={canvas} aria-hidden="true" />
      <span className="terrain-view__hint" aria-hidden="true"><Rotate3d size={13} /> Orbit terrain</span>
    </button>
  );
};

export default TerrainPlot;

import React, { useEffect, useRef } from 'react';

interface FloaterDef {
  id: number;
  baseX: number; // % position within parent container
  baseY: number;
  size: number;
}

const floaters: FloaterDef[] = [
  { id: 1, baseX: 8, baseY: 18, size: 5 },
  { id: 2, baseX: 24, baseY: 78, size: 4 },
  { id: 3, baseX: 46, baseY: 12, size: 6 },
  { id: 4, baseX: 62, baseY: 88, size: 5 },
  { id: 5, baseX: 82, baseY: 32, size: 4 },
  { id: 6, baseX: 16, baseY: 52, size: 5 },
  { id: 7, baseX: 92, baseY: 65, size: 3 },
];

const REPEL_RADIUS = 150;
const REPEL_STRENGTH = 55;
const EASE = 0.12;

const MagneticFloaters: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const offsets = useRef<Record<number, { x: number; y: number }>>(
    Object.fromEntries(floaters.map((f) => [f.id, { x: 0, y: 0 }]))
  );
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mouse.current.x = e.clientX - rect.left;
      mouse.current.y = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let frameId: number;
    const animate = () => {
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();

        floaters.forEach((f) => {
          const baseX = (f.baseX / 100) * rect.width;
          const baseY = (f.baseY / 100) * rect.height;

          const dx = baseX - mouse.current.x;
          const dy = baseY - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let targetX = 0;
          let targetY = 0;

          if (dist < REPEL_RADIUS && dist > 0.01) {
            const force = (REPEL_RADIUS - dist) / REPEL_RADIUS;
            targetX = (dx / dist) * force * REPEL_STRENGTH;
            targetY = (dy / dist) * force * REPEL_STRENGTH;
          }

          const current = offsets.current[f.id];
          current.x += (targetX - current.x) * EASE;
          current.y += (targetY - current.y) * EASE;

          const node = dotRefs.current[f.id];
          if (node) {
            node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
          }
        });
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {floaters.map((f) => (
        <div
          key={f.id}
          ref={(node) => {
            dotRefs.current[f.id] = node;
          }}
          className="absolute rounded-full bg-brand-cyan/70 shadow-[0_0_14px_4px_rgba(0,217,255,0.45)]"
          style={{
            left: `${f.baseX}%`,
            top: `${f.baseY}%`,
            width: f.size * 2,
            height: f.size * 2,
          }}
        />
      ))}
    </div>
  );
};

export default MagneticFloaters;
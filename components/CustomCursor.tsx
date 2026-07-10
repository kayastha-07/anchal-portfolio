import React, { useState, useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'view'>('default');
  const [hidden, setHidden] = useState(true);

  const mouseCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;
      setHidden(false);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('[data-cursor]');
      if (interactive) {
        const type = interactive.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorType('view');
        } else {
          setCursorType('pointer');
        }
      } else {
        const isClickable = 
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') || 
          target.classList.contains('cursor-pointer') ||
          target.getAttribute('role') === 'button';
          
        setCursorType(isClickable ? 'pointer' : 'default');
      }
    };

    const onMouseLeave = () => {
      setHidden(true);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    let animationFrameId: number;
    const render = () => {
      const lerpFactor = 0.15;
      ringCoords.current.x += (mouseCoords.current.x - ringCoords.current.x) * lerpFactor;
      ringCoords.current.y += (mouseCoords.current.y - ringCoords.current.y) * lerpFactor;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseCoords.current.x}px, ${mouseCoords.current.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringCoords.current.x}px, ${ringCoords.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-cyan transition-transform duration-100 ease-out"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 backdrop-blur-[1px] transition-all duration-300 ease-out ${
          cursorType === 'pointer'
            ? 'h-12 w-12 border-brand-cyan bg-brand-cyan/10 scale-110'
            : cursorType === 'view'
            ? 'h-16 w-16 border-brand-cyan bg-brand-cyan/20 scale-125'
            : 'h-6 w-6'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {cursorType === 'view' && (
          <span className="font-mono text-[9px] font-bold tracking-widest text-brand-cyan uppercase animate-fade-in">
            VIEW
          </span>
        )}
      </div>
    </>
  );
};

export default CustomCursor;
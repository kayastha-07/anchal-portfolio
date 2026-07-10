import { useState, useRef, MouseEvent } from 'react';

interface TiltStyle {
  transform: string;
  transition: string;
  boxShadow?: string;
}

export const useTilt = (maxTilt = 12, scale = 1.02) => {
  const [tiltStyle, setTiltStyle] = useState<TiltStyle>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease',
    boxShadow: '0 0px 0px rgba(0, 217, 255, 0)',
  });

  const elementRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = elementRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;

    const normalizedX = x / width;
    const normalizedY = y / height;

    const rotateX = -(normalizedY * maxTilt).toFixed(2);
    const rotateY = (normalizedX * maxTilt).toFixed(2);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.1s ease',
      boxShadow: '0 20px 40px rgba(0, 217, 255, 0.12), 0 8px 16px rgba(181, 0, 255, 0.08)',
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease',
      boxShadow: '0 0px 0px rgba(0, 217, 255, 0)',
    });
  };

  return {
    ref: elementRef,
    style: tiltStyle,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };
};
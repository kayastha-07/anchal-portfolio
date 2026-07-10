import React, { useRef, useState, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

const SPRING = { stiffness: 180, damping: 22, mass: 0.6 };

const ProfileCard: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [shining, setShining] = useState(false);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  // Raw mouse values (-0.5 → 0.5)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring-smoothed rotation
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), SPRING);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), SPRING);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    rawX.set(x);
    rawY.set(y);
    setGlow({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }, [rawX, rawY]);

  const onMouseEnter = () => {
    setHovered(true);
    setShining(true);
    setTimeout(() => setShining(false), 700);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  };

  return (
    <div className="relative flex items-center justify-center select-none">

      {/* ── Background decoration ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%]  w-48 h-48 rounded-full bg-brand-cyan/10  blur-[80px]" />
        <div className="absolute bottom-[10%] right-[5%] w-56 h-56 rounded-full bg-brand-purple/10 blur-[90px]" />
        {/* floating micro particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-brand-cyan/30"
            style={{
              width: 3 + (i % 3),
              height: 3 + (i % 3),
              left: `${10 + i * 14}%`,
              top: `${15 + i * 12}%`,
            }}
            animate={{ y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{
              duration: 3 + i * 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* ── Animated gradient border ── */}
      <div className="relative p-[2px] rounded-3xl" style={{ background: 'transparent' }}>
        <motion.div
          className="absolute inset-0 rounded-3xl"
          style={{
            background:
              'conic-gradient(from 0deg, #00d9ff, #4f6ef7, #b500ff, #00d9ff)',
            opacity: hovered ? 0.9 : 0.55,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />

        {/* ── Tilt + float card ── */}
        <motion.div
          ref={cardRef}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
            perspective: 1200,
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          onMouseMove={onMouseMove}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="relative overflow-hidden rounded-[22px]"
          whileHover={{ scale: 1.015 }}
        >
          {/* Glass background */}
          <div
            className="absolute inset-0 rounded-[22px]"
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(18px)',
            }}
          />

          {/* Cursor glow */}
          <div
            className="absolute inset-0 z-10 pointer-events-none rounded-[22px] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(circle 130px at ${glow.x}% ${glow.y}%, rgba(0,217,255,0.16), transparent)`,
            }}
          />

          {/* Shine sweep */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none rounded-[22px]"
            style={{
              background:
                'linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)',
              width: '70%',
            }}
            initial={{ x: '-120%', opacity: 0 }}
            animate={
              shining
                ? { x: '220%', opacity: [0, 1, 0] }
                : { x: '-120%', opacity: 0 }
            }
            transition={{ duration: 0.65, ease: 'easeOut' }}
          />

          {/* ── Profile image ── */}
          <div className="relative w-72 md:w-80 h-[420px] md:h-[480px]">
            <img
              src="/profile.jpg"
              alt="Anchal Kumar Shrivastav"
              className="w-full h-full object-cover object-top"
              style={{
                filter:
                  'grayscale(1) contrast(1.18) brightness(0.9) saturate(0)',
                transform: hovered ? 'scale(1.04)' : 'scale(1)',
                transition:
                  'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
            />

            {/* Vignette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.55) 100%)',
              }}
            />

            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-28"
              style={{
                background: 'linear-gradient(to top, #030303 10%, transparent)',
              }}
            />

            {/* Inner glow rim */}
            <div
              className="absolute inset-0 rounded-[22px]"
              style={{
                boxShadow: `inset 0 0 ${hovered ? '50px' : '30px'} rgba(0,217,255,0.07)`,
                transition: 'box-shadow 0.4s ease',
              }}
            />
          </div>

          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 z-30">
            <p className="font-mono text-[9px] uppercase tracking-widest text-brand-cyan/60 mb-1">
              // Developer & AI Engineer
            </p>
            <p className="font-display text-base font-black tracking-tight text-white leading-tight">
              ANCHAL KUMAR SHRIVASTAV
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileCard;
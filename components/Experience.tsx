import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { School, Briefcase, Calendar } from 'lucide-react';

const educationData: ExperienceItem[] = [
  {
    role: 'B.Tech in Computer Science & Engineering (AI/ML)',
    company: 'SDGI Global University, Ghaziabad',
    period: '2025 - Present',
    description: 'Pursuing research-oriented undergraduate studies with specialized coursework in machine learning modeling, computer vision, data engineering, and foundational algorithms.',
  },
  {
    role: 'Senior Secondary Education (Class XII)',
    company: 'Local High School',
    period: 'Completed 2025',
    description: 'Focused academic training in Physics, Chemistry, and Advanced Mathematics, building core analytical and logical structures for engineering.',
  },
];

const workData: ExperienceItem[] = [
  {
    role: 'Founder & Full-Stack Engineer — ContextWeave',
    company: 'Self-Founded SaaS Product',
    period: '2025 - Present',
    description: 'Architected and shipped ContextWeave — a production-grade behavioral intelligence SaaS built with FastAPI and deployed on Railway. Features include sliding-window rate limiting, OTP authentication via Resend, NumPy behavioral forecasting, an admin dashboard, and a polished landing page. A real product, not a tutorial clone.',
  },
  {
    role: 'Smart India Hackathon — AI Sign Language System',
    company: 'National-Level Hackathon Participant',
    period: '2025',
    description: 'Built an AI-powered real-time sign language translation system using OpenCV and TensorFlow for the Smart India Hackathon. Engineered for low-latency web environments, translating gestures to text and speech to improve accessibility for the hearing-impaired.',
  },
  {
    role: 'Project Expo — ContextWeave Presenter',
    company: 'SDGI Global University / Innovation Council & CSI',
    period: 'April 2026',
    description: "Selected to present ContextWeave at the university Project Expo 2026, in association with the Institution's Innovation Council and Computer Society of India. Demonstrated the live product to industry judges and faculty.",
  },
];

const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      {children}
    </div>
  );
};

/* ── Numbered glassmorphism badge ─────────────────────────── */
const NumberBadge: React.FC<{ num: number }> = ({ num }) => (
  <motion.div
    className="absolute left-0 top-0 w-9 h-9 rounded-full flex items-center justify-center z-10"
    style={{
      background: 'rgba(0,217,255,0.06)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(0,217,255,0.25)',
      boxShadow: '0 0 14px rgba(0,217,255,0.2), inset 0 0 8px rgba(0,217,255,0.05)',
    }}
    animate={{ y: [0, -3, 0] }}
    transition={{ duration: 3 + num * 0.5, repeat: Infinity, ease: 'easeInOut' }}
  >
    <span className="font-mono text-[10px] font-black text-brand-cyan tracking-wider">
      {String(num).padStart(2, '0')}
    </span>
    {/* Pulse ring */}
    <motion.div
      className="absolute inset-0 rounded-full border border-brand-cyan/20"
      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: num * 0.4 }}
    />
  </motion.div>
);

/* ── Premium timeline card ────────────────────────────────── */
const TimelineCard: React.FC<{ item: ExperienceItem; num: number }> = ({ item, num }) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.25, triggerOnce: true });
  const [hovered, setHovered] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      ref={ref as any}
      className="relative pl-12 md:pl-14"
      initial={{ opacity: 0, x: -20 }}
      animate={isIntersecting ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Numbered badge */}
      <NumberBadge num={num} />

      {/* Card */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={hovered ? { y: -6, scale: 1.015 } : { y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative overflow-hidden rounded-2xl p-6 border cursor-default"
        style={{
          background: hovered
            ? 'rgba(255,255,255,0.025)'
            : 'rgba(255,255,255,0.01)',
          backdropFilter: 'blur(16px)',
          borderColor: hovered ? 'rgba(0,217,255,0.25)' : 'rgba(255,255,255,0.06)',
          boxShadow: hovered
            ? '0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,217,255,0.1)'
            : '0 4px 20px rgba(0,0,0,0.2)',
          transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Cursor-following light */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle 100px at ${glowPos.x}% ${glowPos.y}%, rgba(0,217,255,0.08), transparent)`,
          }}
        />

        {/* Gradient border top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px] rounded-t-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: 'linear-gradient(90deg, transparent, rgba(0,217,255,0.5), rgba(181,0,255,0.3), transparent)',
          }}
        />

        <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-widest text-brand-cyan uppercase bg-brand-cyan/5 border border-brand-cyan/15 px-2.5 py-1 rounded-full mb-4">
          <Calendar size={9} />
          {item.period}
        </span>

        <h4 className="text-base md:text-lg font-bold text-white mb-1 leading-tight">
          {item.role}
        </h4>

        <p className="text-brand-cyan/70 text-[11px] font-mono mb-3">
          {item.company}
        </p>

        <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
};

const Experience: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dotPercent, setDotPercent] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const el = trackRef.current;
      if (!el) { ticking = false; return; }
      const rect = el.getBoundingClientRect();
      const progress = (window.innerHeight / 2 - rect.top) / rect.height;
      setDotPercent(Math.min(Math.max(progress, 0), 1) * 100);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <SectionWrapper>
      <section id="experience" className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 space-y-16 relative z-10">

          {/* Header */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs font-bold tracking-widest text-brand-cyan uppercase">// 04 . CHRONOLOGY</span>
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">MY JOURNEY</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
          </div>

          {/* Grid */}
          <div ref={trackRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">

            {/* ── Layered center timeline line (desktop only) ── */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px">
              {/* Base dim line */}
              <div className="absolute inset-0 bg-white/5" />
              {/* Soft glow */}
              <div className="absolute inset-0 bg-brand-cyan/10 blur-[3px]" />
              {/* Scroll-linked glowing dot */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-cyan z-20"
                style={{
                  top: `${dotPercent}%`,
                  boxShadow: '0 0 16px 4px rgba(0,217,255,0.55)',
                }}
                transition={{ duration: 0.15, ease: 'linear' }}
              />
            </div>

            {/* Experience column */}
            <div className="space-y-10">
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2 border-b border-white/5 pb-2">
                <Briefcase size={11} />01 / EXPERIENCE
              </h3>
              <div className="space-y-8 border-l border-white/5 pl-0">
                {workData.map((item, idx) => (
                  <TimelineCard key={idx} item={item} num={idx + 1} />
                ))}
              </div>
            </div>

            {/* Education column */}
            <div className="space-y-10">
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2 border-b border-white/5 pb-2">
                <School size={11} />02 / EDUCATION
              </h3>
              <div className="space-y-8 border-l border-white/5 pl-0">
                {educationData.map((item, idx) => (
                  <TimelineCard key={idx} item={item} num={idx + 1} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </SectionWrapper>
  );
};

export default Experience;
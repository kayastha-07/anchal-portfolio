import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import {
  Code2, Braces, Terminal, Brain, GitPullRequest,
  Layers, Globe, Database, Cpu,
} from 'lucide-react';

interface SkillItem {
  name: string;
  level: number;
  icon: React.ReactNode;
  badge: string;
  badgeVariant: 'advanced' | 'intermediate' | 'learning' | 'creative';
  size?: 'featured' | 'normal';
  years?: number;
}

interface Category {
  label: string;
  iconNode: React.ReactNode;
  color: string;
  skills: SkillItem[];
}

const categories: Category[] = [
  {
    label: 'Core Languages',
    iconNode: <Terminal size={13} />,
    color: 'brand-cyan',
    skills: [
      { name: 'JavaScript (ES6+)', level: 90, icon: <Code2 size={18} />, badge: 'Advanced', badgeVariant: 'advanced', size: 'featured' },
      { name: 'Python', level: 80, icon: <Terminal size={18} />, badge: 'Advanced', badgeVariant: 'advanced' },
      { name: 'C++', level: 75, icon: <Braces size={18} />, badge: 'Intermediate', badgeVariant: 'intermediate' },
    ],
  },
  {
    label: 'Client & Design',
    iconNode: <Layers size={13} />,
    color: 'blue-400',
    skills: [
      { name: 'React.js', level: 85, icon: <Layers size={18} />, badge: 'Advanced', badgeVariant: 'advanced', size: 'featured' },
      { name: 'TypeScript', level: 80, icon: <Code2 size={18} />, badge: 'Advanced', badgeVariant: 'advanced' },
      { name: 'HTML5 & CSS3', level: 90, icon: <Globe size={18} />, badge: 'Advanced', badgeVariant: 'advanced' },
    ],
  },
  {
    label: 'Systems & AI',
    iconNode: <Brain size={13} />,
    color: 'brand-purple',
    skills: [
      { name: 'AI/ML Basics', level: 65, icon: <Brain size={18} />, badge: 'Learning', badgeVariant: 'learning' },
      { name: 'Data Structures', level: 70, icon: <Cpu size={18} />, badge: 'Intermediate', badgeVariant: 'intermediate' },
      { name: 'Git & GitHub', level: 80, icon: <GitPullRequest size={18} />, badge: 'Advanced', badgeVariant: 'advanced' },
    ],
  },
  {
    label: 'Backend & Tools',
    iconNode: <Database size={13} />,
    color: 'brand-cyan',
    skills: [
      { name: 'Node.js / Express', level: 72, icon: <Database size={18} />, badge: 'Intermediate', badgeVariant: 'intermediate' },
      { name: 'FastAPI / Python', level: 78, icon: <Terminal size={18} />, badge: 'Intermediate', badgeVariant: 'intermediate' },
    ],
  },
];

const badgeStyles = {
  advanced: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20',
  intermediate: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  learning: 'bg-brand-purple/10 text-purple-400 border-brand-purple/20',
  creative: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
};

/* ── Individual skill card ────────────────────────────────── */
const SkillCard: React.FC<{ skill: SkillItem; delay: number; featured?: boolean }> = ({
  skill, delay, featured = false,
}) => {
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={hovered ? { y: -8, scale: 1.02 } : { y: 0, scale: 1 }}
      className={`relative overflow-hidden rounded-2xl p-5 border cursor-default ${
        featured ? 'md:col-span-2' : ''
      }`}
      style={{
        background: hovered ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.01)',
        backdropFilter: 'blur(14px)',
        borderColor: hovered ? 'rgba(0,217,255,0.2)' : 'rgba(255,255,255,0.06)',
        boxShadow: hovered
          ? '0 24px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,217,255,0.08)'
          : '0 2px 12px rgba(0,0,0,0.15)',
        transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Cursor glow */}
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle 90px at ${glowPos.x}% ${glowPos.y}%, rgba(0,217,255,0.1), transparent)`,
        }}
      />

      {/* Top gradient line on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] rounded-t-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: 'linear-gradient(90deg, transparent, rgba(0,217,255,0.6), rgba(181,0,255,0.3), transparent)',
        }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <motion.div
            className="text-brand-cyan p-2 bg-brand-cyan/5 border border-brand-cyan/10 rounded-xl"
            animate={hovered ? { rotate: 8, scale: 1.1 } : { rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {skill.icon}
          </motion.div>
          <div>
            <p className="font-semibold text-sm text-white leading-tight">{skill.name}</p>
            {skill.years && (
              <p className="text-[10px] text-gray-500 font-mono mt-0.5">{skill.years}+ years experience</p>
            )}
          </div>
        </div>

        {/* Badge */}
        <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeStyles[skill.badgeVariant]}`}>
          {skill.badge}
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative z-10">
        <div className="flex justify-between mb-1.5">
          <span className="text-[10px] text-gray-500 font-mono">Proficiency</span>
          <motion.span
            className="text-[10px] font-mono font-bold text-brand-cyan"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {skill.years ? `${skill.years}+ YRS` : `${skill.level}%`}
          </motion.span>
        </div>

        {/* Track */}
        <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1], delay: delay + 0.2 }}
            style={{
              background: hovered
                ? 'linear-gradient(90deg, #00d9ff, #4f6ef7, #b500ff)'
                : 'linear-gradient(90deg, #00d9ff 0%, #4f6ef7 50%, #b500ff 100%)',
              boxShadow: hovered ? '0 0 8px rgba(0,217,255,0.4)' : 'none',
              transition: 'box-shadow 0.3s',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

/* ── Category block ────────────────────────────────────────── */
const CategoryBlock: React.FC<{ cat: Category; blockDelay: number }> = ({ cat, blockDelay }) => (
  <div className="space-y-4">
    {/* Category header */}
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: blockDelay }}
      className="flex items-center gap-2 border-b border-white/5 pb-2"
    >
      <span className="text-brand-cyan/70">{cat.iconNode}</span>
      <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500">
        {cat.label}
      </h3>
    </motion.div>

    {/* Skill cards grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cat.skills.map((skill, idx) => (
        <SkillCard
          key={skill.name}
          skill={skill}
          featured={skill.size === 'featured'}
          delay={blockDelay + idx * 0.08}
        />
      ))}
    </div>
  </div>
);

/* ── Main section ──────────────────────────────────────────── */
const Skills: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.05 });

  return (
    <section id="skills" className="py-32 relative">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-[-5%] w-64 h-64 rounded-full bg-brand-cyan/5 blur-[100px]" />
        <div className="absolute bottom-1/4 right-[-5%] w-72 h-72 rounded-full bg-brand-purple/5 blur-[120px]" />
      </div>

      <div
        ref={ref as any}
        className={`max-w-5xl mx-auto px-6 space-y-16 relative z-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section header */}
        <div className="flex flex-col space-y-4">
          <span className="text-xs font-bold tracking-widest text-brand-cyan uppercase">// 02 . CAPABILITIES</span>
          <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">TECH STACK</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
        </div>

        {/* Bento grid — 2 columns of categories on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {categories.map((cat, idx) => (
            <CategoryBlock key={cat.label} cat={cat} blockDelay={idx * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
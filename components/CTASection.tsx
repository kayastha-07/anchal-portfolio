import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative glass-card border border-white/10 bg-white/[0.02] rounded-3xl px-6 sm:px-12 py-14 sm:py-16 text-center overflow-hidden"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-brand-cyan/10 blur-[100px] animate-glow" />
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-purple/10 blur-[90px] animate-blob-slow" />
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-6">
        <h3 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white leading-tight">
          Have an idea?
          <br />
          <span className="bg-gradient-to-r from-brand-cyan via-blue-400 to-brand-purple bg-clip-text text-transparent">
            Let's turn it into reality.
          </span>
        </h3>
        <p className="max-w-md text-sm text-gray-400 font-light">
          Tell me what you're building — I'll help you ship it fast, clean, and production-ready.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <a
            href="#contact"
            data-cursor="pointer"
            className="premium-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_30px_rgba(0,217,255,0.3)]"
          >
            Hire Me
            <ArrowUpRight size={14} />
          </a>

          <a
            href="#contact"
            data-cursor="pointer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/10 hover:border-brand-cyan bg-white/5 hover:bg-brand-cyan/5 text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300"
          >
            <CalendarDays size={14} />
            Schedule a Call
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default CTASection;

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Palette, Rocket, LifeBuoy } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Fast Development',
    description: 'Rapid, iterative builds without cutting corners on quality.',
  },
  {
    icon: Palette,
    title: 'Premium UI Design',
    description: 'Interfaces that feel crafted, not templated — every detail intentional.',
  },
  {
    icon: Rocket,
    title: 'High Performance',
    description: 'Optimized, GPU-accelerated builds that load fast and feel instant.',
  },
  {
    icon: LifeBuoy,
    title: 'Long-Term Support',
    description: "Post-launch help whenever you need it — you're never left alone.",
  },
];

const WhyChooseMe: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col items-center text-center space-y-3 mb-12">
        <span className="text-xs font-bold tracking-widest text-brand-purple uppercase font-mono">
          // WHY WORK WITH ME
        </span>
        <div className="w-10 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {reasons.map((reason, i) => {
          const Icon = reason.icon;
          return (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative glass-card border border-white/5 bg-white/[0.01] rounded-2xl p-6 overflow-hidden hover:border-brand-cyan/30 hover:-translate-y-1.5 transition-all duration-500"
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  padding: 1,
                  background: 'linear-gradient(135deg, rgba(0,217,255,0.35), rgba(181,0,255,0.35))',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-brand-cyan/10 blur-[40px] group-hover:bg-brand-cyan/20 transition-colors duration-500" />

              <div className="relative z-10 space-y-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 text-brand-cyan group-hover:text-white group-hover:bg-brand-cyan/20 group-hover:border-brand-cyan/40 transition-colors duration-300">
                  <Icon size={20} />
                </div>
                <h3 className="text-sm font-display font-bold text-white tracking-tight">{reason.title}</h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WhyChooseMe;
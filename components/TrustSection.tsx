import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Code2, Smartphone, InfinityIcon, Gauge, Search, Palette, HeadphonesIcon } from 'lucide-react';

const trustItems = [
  { label: 'Fast Delivery', icon: Zap },
  { label: 'Clean Code', icon: Code2 },
  { label: 'Fully Responsive', icon: Smartphone },
  { label: 'Lifetime Source Code', icon: InfinityIcon },
  { label: 'Performance Optimized', icon: Gauge },
  { label: 'SEO Friendly', icon: Search },
  { label: 'Modern UI/UX', icon: Palette },
  { label: 'Post-launch Support', icon: HeadphonesIcon },
];

const TrustSection: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {trustItems.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.02] border border-white/5 hover:border-brand-cyan/30 hover:bg-brand-cyan/5 transition-colors duration-300"
          >
            <Icon size={13} className="text-brand-cyan" />
            <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-gray-300">
              {item.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TrustSection;
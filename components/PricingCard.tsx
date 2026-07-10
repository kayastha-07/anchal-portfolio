import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';
import { useMousePosition } from '../hooks/useMousePosition';
import type { Currency } from './PricingToggle';

export interface PricingPlan {
  icon: LucideIcon;
  title: string;
  description: string;
  priceINR: number | null;
  priceUSD: number | null;
  customPrice?: string;
  suffix?: string;
  features: string[];
  buttonLabel: string;
  href: string;
  popular?: boolean;
}

/* Detects touch / coarse-pointer devices so heavy 3D tilt is skipped there,
   per the "disable heavy 3D effects on touch devices" requirement. */
const usePointerFine = () => {
  const [isFine, setIsFine] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFine(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsFine(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);
  return isFine;
};

const AnimatedPrice: React.FC<{ plan: PricingPlan; currency: Currency }> = ({ plan, currency }) => {
  if (plan.customPrice) {
    return (
      <span className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
        {plan.customPrice}
      </span>
    );
  }

  const value = currency === 'INR' ? plan.priceINR : plan.priceUSD;
  const symbol = currency === 'INR' ? '₹' : '$';

  return (
    <span className="inline-flex items-baseline gap-1 overflow-hidden h-[2.75rem] sm:h-[3rem]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={currency}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight"
        >
          {symbol}
          {value?.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}
        </motion.span>
      </AnimatePresence>
      {plan.suffix && <span className="text-sm font-mono text-gray-500 self-end pb-1">{plan.suffix}</span>}
    </span>
  );
};

const PricingCard: React.FC<{ plan: PricingPlan; currency: Currency; index: number }> = ({ plan, currency, index }) => {
  const isFinePointer = usePointerFine();
  const tilt = useTilt(isFinePointer ? 7 : 0, isFinePointer ? 1.015 : 1);
  const mousePos = useMousePosition();
  const Icon = plan.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return;
    tilt.onMouseMove(e as any);
    mousePos.onMouseMove(e as any);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div
        ref={(node) => {
          tilt.ref.current = node;
          mousePos.ref.current = node as any;
        }}
        style={isFinePointer ? tilt.style : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={isFinePointer ? tilt.onMouseLeave : undefined}
        className={`group relative h-full flex flex-col spotlight-card overflow-hidden rounded-2xl p-6 sm:p-7 transition-colors duration-500 ${
          plan.popular
            ? 'glass-card border border-brand-cyan/30 bg-gradient-to-b from-brand-cyan/[0.06] to-transparent shadow-[0_0_40px_rgba(0,217,255,0.08)]'
            : 'glass-card border border-white/5 bg-white/[0.01]'
        }`}
      >
        {/* Animated gradient border sheen on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            padding: 1,
            background: 'linear-gradient(135deg, rgba(0,217,255,0.4), rgba(59,130,246,0.25), rgba(181,0,255,0.4))',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {plan.popular && (
          <span className="absolute -top-px right-6 translate-y-[-50%] text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple text-black shadow-[0_4px_15px_rgba(0,217,255,0.3)]">
            ⭐ Most Popular
          </span>
        )}

        <div className="relative z-10 flex flex-col h-full">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-white/5 border border-white/10 text-brand-cyan group-hover:text-white group-hover:bg-brand-cyan/20 group-hover:border-brand-cyan/40 transition-colors duration-300">
            <Icon size={20} />
          </div>

          <h3 className="text-lg font-display font-bold text-white tracking-tight mb-1.5">{plan.title}</h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">{plan.description}</p>

          <div className="mb-6">
            <AnimatedPrice plan={plan} currency={currency} />
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs text-gray-300 font-light">
                <Check size={14} className="text-brand-cyan mt-0.5 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={plan.href}
            data-cursor="pointer"
            className={`premium-btn inline-flex items-center justify-center gap-1.5 w-full px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
              plan.popular
                ? 'bg-brand-cyan text-black shadow-[0_4px_20px_rgba(0,217,255,0.25)]'
                : 'bg-white/5 border border-white/10 text-white hover:bg-white'
            }`}
          >
            {plan.buttonLabel}
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Featured "Need Something Unique?" card — visually distinct from pricing cards ── */
export const NeedCustomCard: React.FC<{ index: number }> = ({ index }) => {
  const isFinePointer = usePointerFine();
  const tilt = useTilt(isFinePointer ? 5 : 0, isFinePointer ? 1.01 : 1);
  const mousePos = useMousePosition();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return;
    tilt.onMouseMove(e as any);
    mousePos.onMouseMove(e as any);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div
        ref={(node) => {
          tilt.ref.current = node;
          mousePos.ref.current = node as any;
        }}
        style={isFinePointer ? tilt.style : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={isFinePointer ? tilt.onMouseLeave : undefined}
        className="group relative h-full flex flex-col justify-center items-start spotlight-card overflow-hidden rounded-2xl p-6 sm:p-7 border border-brand-purple/25 bg-gradient-to-br from-brand-purple/10 via-white/[0.02] to-brand-cyan/5 shadow-[0_0_40px_rgba(181,0,255,0.08)]"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-purple/20 blur-[60px] group-hover:bg-brand-purple/30 transition-colors duration-500" />

        <div className="relative z-10 space-y-5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-brand-purple/30 text-brand-purple">
            <Sparkles size={20} className="group-hover:animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <h3 className="text-lg font-display font-bold text-white tracking-tight leading-snug">
            Need Something<br />Unique?
          </h3>
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            Every project is different. Let's discuss your idea and build something tailored specifically for your business.
          </p>

          <a
            href="#contact"
            data-cursor="pointer"
            className="premium-btn inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest bg-white/5 border border-brand-purple/40 text-white hover:bg-brand-purple transition-all duration-300"
          >
            Book Free Consultation
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default PricingCard;

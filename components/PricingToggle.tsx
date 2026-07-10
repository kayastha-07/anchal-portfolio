import React from 'react';
import { motion } from 'framer-motion';

export type Currency = 'INR' | 'USD';

interface PricingToggleProps {
  currency: Currency;
  onChange: (currency: Currency) => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ currency, onChange }) => {
  return (
    <div
      className="relative inline-flex items-center p-1 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-md"
      role="tablist"
      aria-label="Currency selector"
    >
      {(['INR', 'USD'] as Currency[]).map((c) => {
        const isActive = currency === c;
        return (
          <button
            key={c}
            type="button"
            data-cursor="pointer"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(c)}
            className={`relative z-10 px-5 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest font-mono transition-colors duration-300 ${
              isActive ? 'text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="currency-thumb"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple shadow-[0_4px_20px_rgba(0,217,255,0.35)]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {c === 'INR' ? <>INR <span className="opacity-80">₹</span></> : <>USD <span className="opacity-80">$</span></>}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PricingToggle;
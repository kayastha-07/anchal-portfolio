import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, LayoutDashboard, Cpu } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import PricingToggle, { type Currency } from './PricingToggle';
import PricingCard, { NeedCustomCard, type PricingPlan } from './PricingCard';
import TrustSection from './TrustSection';
import WhyChooseMe from './WhyChooseMe';
import CTASection from './CTASection';

const plans: PricingPlan[] = [
  {
    icon: Globe,
    title: 'Portfolio Website',
    description: 'Perfect for students, professionals and creators.',
    priceINR: 4999,
    priceUSD: 59,
    suffix: '+',
    features: [
      'Modern responsive portfolio',
      'Premium animations',
      'Contact form',
      'Mobile optimized',
      'SEO ready',
      'Deployment',
      'Source code',
    ],
    buttonLabel: 'Hire Me',
    href: '#contact',
  },
  {
    icon: LayoutDashboard,
    title: 'Business Website',
    description: 'For businesses ready to scale online.',
    priceINR: 10999,
    priceUSD: 115,
    suffix: '+',
    features: [
      'Multi-page website',
      'Admin dashboard',
      'Authentication',
      'Database',
      'API integration',
      'Performance optimization',
      'Deployment',
      'Free support',
    ],
    buttonLabel: 'Start Project',
    href: '#contact',
    popular: true,
  },
  {
    icon: Cpu,
    title: 'Full Stack / Custom Project',
    description: 'For ambitious products and platforms.',
    priceINR: null,
    priceUSD: null,
    customPrice: 'Custom Quote',
    features: [
      'Full-stack web application',
      'AI integration',
      'Custom backend',
      'Database architecture',
      'Authentication',
      'Payment gateway',
      'Admin panel',
      'Ongoing support',
    ],
    buttonLabel: "Let's Talk",
    href: '#contact',
  },
];

/* ── Subtle twinkling sparkle field (reduced-opacity decorative layer) ── */
const SparkleField: React.FC = () => {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2.5,
      })),
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.4, 0.8] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.05 });
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      {children}
    </div>
  );
};

const FreelancePricing: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('INR');

  return (
    <SectionWrapper>
      <section id="freelance" className="py-32 relative">
        {/* Background decoration — gradient mesh, glowing orbs, light beams, sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-brand-cyan/[0.06] via-blue-500/[0.04] to-brand-purple/[0.06] blur-[120px]" />
          <div className="absolute top-1/3 left-[-10%] w-72 h-72 rounded-full bg-brand-cyan/5 blur-[110px] animate-blob-slow" />
          <div className="absolute bottom-0 right-[-10%] w-80 h-80 rounded-full bg-brand-purple/5 blur-[120px] animate-blob-slow" style={{ animationDelay: '3s' }} />
          {/* Light beams */}
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-cyan/10 to-transparent" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-brand-purple/10 to-transparent" />
          <SparkleField />
        </div>

        <div className="max-w-6xl mx-auto px-6 space-y-20 relative z-10">
          {/* Section header */}
          <div className="flex flex-col items-center text-center space-y-5 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-brand-cyan uppercase font-mono">
              // 06 . FREELANCING
            </span>
            <h2 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-white leading-[1.05]">
              LET'S BUILD
              <br />
              <span className="bg-gradient-to-r from-brand-cyan via-blue-400 to-brand-purple bg-clip-text text-transparent">
                SOMETHING AMAZING
              </span>
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
            <p className="text-gray-400 text-sm leading-relaxed font-light max-w-xl">
              I help startups, businesses and creators build premium websites, modern web applications
              and AI-powered solutions with performance, clean architecture and exceptional user experience.
            </p>
          </div>

          {/* Currency toggle */}
          <div className="flex justify-center">
            <PricingToggle currency={currency} onChange={setCurrency} />
          </div>

          {/* Pricing grid — 4 cols desktop / 2 cols tablet / 1 col mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {plans.map((plan, i) => (
              <PricingCard key={plan.title} plan={plan} currency={currency} index={i} />
            ))}
            <NeedCustomCard index={plans.length} />
          </div>

          {/* Trust indicators */}
          <TrustSection />

          {/* Why work with me */}
          <WhyChooseMe />

          {/* Closing CTA */}
          <CTASection />
        </div>
      </section>
    </SectionWrapper>
  );
};

export default FreelancePricing;
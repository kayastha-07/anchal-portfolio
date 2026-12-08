import { useState } from 'react';
import { ArrowUpRight, Check, Cpu, Globe, LayoutDashboard } from 'lucide-react';
import type { Currency } from './PricingToggle';

const plans = [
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
  },
];

const FreelancePricing = () => {
  const [currency, setCurrency] = useState<Currency>('INR');

  return (
    <section id="freelance" className="section wrap">
      <header className="section-heading service-heading">
        <div>
          <p className="eyebrow">Freelance services</p>
          <h2 className="section-title">Let’s build something<span>.</span></h2>
        </div>
        <div className="currency-toggle" role="group" aria-label="Display currency">
          {(['INR', 'USD'] as const).map(option => (
            <button key={option} type="button" aria-pressed={currency === option} onClick={() => setCurrency(option)}>{option}</button>
          ))}
        </div>
      </header>
      <div className="service-grid">
        {plans.map(plan => {
          const Icon = plan.icon;
          const price = currency === 'INR' ? plan.priceINR : plan.priceUSD;
          const formatted = price === null ? plan.customPrice : new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
            style: 'currency', currency, maximumFractionDigits: 0,
          }).format(price) + (plan.suffix ?? '');
          return (
            <article className="surface service-card" key={plan.title} data-popular={plan.popular}>
              <Icon className="section-icon" size={23} aria-hidden="true" />
              <h3>{plan.title}</h3>
              <p>{plan.description}</p>
              <p className="service-price" aria-live="polite">{formatted}</p>
              <ul>
                {plan.features.map(feature => <li key={feature}><Check size={15} aria-hidden="true" /> {feature}</li>)}
              </ul>
              <a className="button button-secondary" href="#contact">{plan.buttonLabel} <ArrowUpRight size={16} /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default FreelancePricing;

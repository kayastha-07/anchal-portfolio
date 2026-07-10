import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useTilt } from '../hooks/useTilt';
import { Award, ExternalLink } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

const certificatesData: Certificate[] = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co. (via Forage)',
    date: 'March 30, 2026',
    image: '/certificates/jpmorgan-forage.png',
    description: 'Completed a virtual job simulation covering project setup, Kafka integration, H2 database integration, and REST API development.',
  },
  {
    title: 'Online Coding Competition',
    issuer: 'Tech Wave Club, School of Engineering & Technology',
    date: 'April 27, 2026',
    image: '/certificates/techwave-quiz.png',
    description: 'Completed an online coding quiz competition, conducted in association with SDGI Global University.',
  },
  {
    title: 'Project Expo 2026 — Participation',
    issuer: 'SDGI Global University, Ghaziabad',
    date: 'April 30, 2026',
    image: '/certificates/expo-2026.jpeg',
    description: "Presented ContextWeave as part of Team ContextWeave at the university's Project Expo, in association with the Institution's Innovation Council and Computer Society of India.",
  },
];

const SectionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref as any}
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {children}
    </div>
  );
};

const CertificateCard: React.FC<{ cert: Certificate }> = ({ cert }) => {
  const tilt = useTilt(6, 1.02);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      ref={tilt.ref as any}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove as any}
      onMouseLeave={tilt.onMouseLeave}
      className="glass-card overflow-hidden border border-white/5 bg-white/[0.01] rounded-2xl group flex flex-col"
    >
      <a
        href={cert.image}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="view"
        className="relative block overflow-hidden aspect-[16/10] bg-black/40"
      >
        {!imgError ? (
          <img
            src={cert.image}
            alt={cert.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs font-mono">
            Image not found
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
          <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-white bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <ExternalLink size={11} />
            View Full
          </span>
        </div>
      </a>

      <div className="p-6 space-y-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-md font-display font-bold tracking-tight text-white leading-tight">
            {cert.title}
          </h3>
          <span className="shrink-0 text-brand-cyan p-1.5 bg-brand-cyan/5 border border-brand-cyan/10 rounded-lg">
            <Award size={14} />
          </span>
        </div>

        <p className="text-brand-cyan text-xs font-mono">{cert.issuer}</p>
        <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">{cert.date}</p>
        <p className="text-gray-400 text-xs leading-relaxed font-light mt-1">{cert.description}</p>
      </div>
    </div>
  );
};

const Certificates: React.FC = () => {
  return (
    <SectionWrapper>
      <section id="certificates" className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 space-y-16 relative z-10">
          <div className="flex flex-col space-y-4">
            <span className="text-xs font-bold tracking-widest text-brand-cyan uppercase">
              // 05 . CREDENTIALS
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">
              CERTIFICATIONS
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certificatesData.map((cert, index) => (
              <CertificateCard key={index} cert={cert} />
            ))}
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
};

export default Certificates;
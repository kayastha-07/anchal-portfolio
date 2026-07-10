import React from 'react';
import { useCounter } from '../hooks/useCounter';
import { useTilt } from '../hooks/useTilt';
import { useMousePosition } from '../hooks/useMousePosition';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Award, Code2, Cpu } from 'lucide-react';
import ProfileCard from './ProfileCard';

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

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  targetNum: number;
}

const StatCard: React.FC<StatItemProps> = ({ icon, label, targetNum }) => {
  const { ref: counterRef, count } = useCounter(targetNum, 1800);
  const tilt = useTilt(8, 1.02);
  const mousePos = useMousePosition();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    tilt.onMouseMove(e as any);
    mousePos.onMouseMove(e as any);
  };

  return (
    <div
      ref={(node) => {
        tilt.ref.current = node;
        mousePos.ref.current = node as any;
      }}
      style={tilt.style}
      onMouseMove={handleMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="glass-card spotlight-card p-5 flex flex-col items-center justify-center text-center relative border border-white/5 bg-white/[0.01] rounded-xl"
    >
      <div className="text-brand-cyan mb-2 flex items-center justify-center p-2.5 rounded-full bg-brand-cyan/5 border border-brand-cyan/10">
        {icon}
      </div>
      <div ref={counterRef as any} className="text-3xl font-display font-black tracking-tight text-white mb-0.5">
        {count}<span className="text-brand-cyan">+</span>
      </div>
      <div className="text-gray-400 text-[10px] font-mono uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
};

const About: React.FC = () => {
  return (
    <SectionWrapper>
      <section id="about" className="py-32 relative select-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.8)_80%)] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">

          {/* ── LEFT — Premium profile card ── */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <ProfileCard />
          </div>

          {/* ── RIGHT — Text + stats ── */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-brand-purple uppercase">
                // 01 . IDENTITY
              </span>
              <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">
                WHO AM I
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
            </div>

            <div className="space-y-4 font-light text-gray-400 leading-relaxed text-sm md:text-base">
              <p className="text-white text-md md:text-lg font-normal">
                I am a second-year B.Tech CSE student specializing in Artificial Intelligence and Machine Learning at SDGI Global University, Ghaziabad.
              </p>
              <p>
                My coding philosophy rests on combining the mathematical rigor of data science with the fluid aesthetic standards of premium design. I build applications that not only solve engineering challenges but do so through experiences that are visually intuitive.
              </p>
              <p>
                Whether competing in national forums like the Smart India Hackathon, shipping production SaaS like ContextWeave, or engineering custom ML pipelines — I approach software construction systematically. I view code as a medium to install intelligence into the web.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 font-mono text-[10px] tracking-wider uppercase text-brand-cyan">
              <span className="px-3 py-1 border border-brand-cyan/20 bg-brand-cyan/5 rounded">AI/ML Engineer</span>
              <span className="px-3 py-1 border border-brand-cyan/20 bg-brand-cyan/5 rounded">React/TS Builder</span>
              <span className="px-3 py-1 border border-brand-cyan/20 bg-brand-cyan/5 rounded">Hackathon Veteran</span>
            </div>

            {/* Stat cards — horizontal row */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <StatCard icon={<Cpu size={18} />} label="Projects Built" targetNum={5} />
              <StatCard icon={<Award size={18} />} label="Hackathons" targetNum={3} />
              <StatCard icon={<Code2 size={18} />} label="Technologies" targetNum={12} />
            </div>
          </div>

        </div>
      </section>
    </SectionWrapper>
  );
};

export default About;
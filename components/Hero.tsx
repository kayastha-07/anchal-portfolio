import React, { useState, useEffect } from 'react';
import InteractiveOrb from './InteractiveOrb';
import { useTilt } from '../hooks/useTilt';
import { ArrowDown, Code2, Download } from 'lucide-react';

const titles = [
  'ASPIRING AI/ML ENGINEER',
  'FULL-STACK DEVELOPER',
  'HACKATHON ENTHUSIAST',
];

const Hero: React.FC = () => {
  const [titleIdx, setTitleIdx] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const imgTilt = useTilt(10, 1.05);

  useEffect(() => {
    const fullText = titles[titleIdx];
    const typingSpeed = isDeleting ? 40 : 80;

    const handleType = () => {
      if (isDeleting) {
        setSubText(fullText.substring(0, subText.length - 1));
      } else {
        setSubText(fullText.substring(0, subText.length + 1));
      }

      if (!isDeleting && subText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && subText === '') {
        setIsDeleting(false);
        setTitleIdx((prev) => (prev + 1) % titles.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [subText, isDeleting, titleIdx]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col items-center justify-center py-20 overflow-hidden text-center"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left max-w-6xl z-10">
        <div className="lg:col-span-7 flex flex-col space-y-8 select-none order-2 lg:order-1">
          <div className="inline-flex items-center space-x-2 text-brand-cyan text-xs font-bold tracking-widest uppercase bg-brand-cyan/5 border border-brand-cyan/15 px-3 py-1 rounded-full w-max">
            <Code2 size={12} className="animate-pulse" />
            <span>Agentic Systems Architect</span>
          </div>

          <div className="space-y-2">
            <div className="text-reveal-container">
              <h1 className="text-reveal-item text-4xl sm:text-5xl md:text-7xl font-display font-black tracking-tight text-white leading-[1.05]">
                ANCHAL
              </h1>
            </div>
            <div className="text-reveal-container">
              <h1
                className="text-reveal-item text-4xl sm:text-5xl md:text-7xl font-display font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-blue-500 to-brand-purple leading-[1.05]"
                style={{ animationDelay: '0.15s' }}
              >
                SHRIVASTAV
              </h1>
            </div>
          </div>

          <div className="h-8">
            <p className="font-mono text-sm md:text-base font-bold tracking-wider text-gray-400">
              » <span className="text-white">{subText}</span>
              <span className="text-brand-cyan animate-pulse">|</span>
            </p>
          </div>

          <p className="max-w-xl text-gray-400 text-sm md:text-md leading-relaxed font-light">
            Building intelligent applications that combine advanced computer vision with responsive
            frontend architectures. Focused on machine learning engineering and high-efficiency
            full-stack systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#projects"
              data-cursor="pointer"
              className="premium-btn inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_30px_rgba(0,217,255,0.3)]"
            >
              Explore Projects
            </a>

            <a
              href="/Anchal_Kumar_Shrivastav_Resume.docx"
              download="Anchal_Kumar_Shrivastav_Resume.docx"
              data-cursor="pointer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-cyan/10 border border-brand-cyan/40 hover:bg-brand-cyan hover:text-black text-brand-cyan font-semibold text-xs uppercase tracking-widest transition-all duration-300"
            >
              <Download size={13} />
              Resume
            </a>

            <a
              href="#contact"
              data-cursor="pointer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/10 hover:border-brand-cyan bg-white/5 hover:bg-brand-cyan/5 text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300"
            >
              Connect
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div className="order-2 md:order-1 animate-float">
              <InteractiveOrb />
            </div>

            <div
              ref={imgTilt.ref as any}
              style={imgTilt.style}
              onMouseMove={imgTilt.onMouseMove as any}
              onMouseLeave={imgTilt.onMouseLeave as any}
              className="relative order-1 md:order-2 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border border-white/15 bg-white/5 shadow-2xl group transition-all"
            >
              <div className="absolute inset-0 border border-brand-cyan/30 rounded-full scale-95 group-hover:border-brand-cyan group-hover:scale-100 transition-all duration-500" />
              <img
                src="/profile.jpg"
                alt="Anchal Kumar Shrivastav"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 flex flex-col items-center animate-bounce text-gray-500 hover:text-white transition-colors duration-300">
        <span className="font-mono text-[9px] uppercase tracking-widest mb-1.5">scroll</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
};

export default Hero;
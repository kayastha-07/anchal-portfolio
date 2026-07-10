import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [logText, setLogText] = useState('Initializing quantum engine...');
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const logs = [
      'Establishing connection to AKS core...',
      'Compiling custom algorithms...',
      'Synthesizing full-stack matrix...',
      'Aligning AI/ML synapses...',
      'Rendering developer universe...',
      'Optimization complete. Welcome.',
    ];

    const startTime = Date.now();
    const duration = 2400;

    const updateLoader = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easedProgress = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      const currentPercent = Math.floor(easedProgress * 100);
      setPercent(currentPercent);

      const logIdx = Math.min(Math.floor(progress * logs.length), logs.length - 1);
      setLogText(logs[logIdx]);

      if (progress < 1) {
        requestAnimationFrame(updateLoader);
      } else {
        setPercent(100);
        setTimeout(() => {
          setIsFading(true);
          setTimeout(() => {
            onComplete();
          }, 800);
        }, 300);
      }
    };

    requestAnimationFrame(updateLoader);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030303] transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isFading ? '-translate-y-full opacity-0' : 'translate-y-0'
      }`}
    >
      <div className="relative flex flex-col items-center max-w-sm px-4">
        <div className="relative mb-8 w-24 h-24">
          <div className="absolute inset-0 bg-brand-cyan/20 blur-xl rounded-full animate-pulse" />
          
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-brand-cyan stroke-current"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon
              points="50,5 90,28 90,72 50,95 10,72 10,28"
              className="opacity-20"
            />
            <path
              d="M30 40 L50 25 L70 40 M50 25 L50 75 M30 60 L70 60"
              strokeDasharray="250"
              strokeDashoffset={250 - (2.5 * percent)}
              className="transition-all duration-75"
              strokeWidth="3.5"
            />
          </svg>
        </div>

        <div className="h-6 overflow-hidden text-center">
          <p className="font-mono text-xs text-brand-cyan/70 uppercase tracking-widest animate-pulse">
            {logText}
          </p>
        </div>

        <div className="w-48 h-[1px] bg-white/10 mt-6 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-cyan to-brand-purple transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
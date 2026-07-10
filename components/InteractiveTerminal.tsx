import React, { useState, useEffect } from 'react';
import { Terminal, Play, RotateCcw } from 'lucide-react';

const InteractiveTerminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [completed, setCompleted] = useState(false);

  const command = 'npm install ambition';
  const installSequence = [
    '» Fetching package manifests...',
    '» Resolving dependencies...',
    '» Installing dev-core-matrix (1.4.2)...',
    '» Optimizing neural-weights...',
    '» Connecting B.Tech CSE synapses...',
    '» Building future modules...',
    'Success ✓ ambition installed successfully.'
  ];

  const runTerminal = async () => {
    setLines([]);
    setIsTyping(true);
    setCompleted(false);

    let typed = '';
    for (let i = 0; i < command.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 80));
      typed += command[i];
      setLines([`$ ${typed}`]);
    }

    setIsTyping(false);
    await new Promise((resolve) => setTimeout(resolve, 400));

    for (let i = 0; i < installSequence.length; i++) {
      const delay = installSequence[i].startsWith('Success') ? 800 : 350;
      await new Promise((resolve) => setTimeout(resolve, delay));
      setLines((prev) => [...prev, installSequence[i]]);
    }

    setCompleted(true);
  };

  useEffect(() => {
    runTerminal();
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto glass-card overflow-hidden shadow-2xl border border-white/5 bg-black/40">
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/5">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center space-x-2 text-gray-500 text-xs font-mono">
          <Terminal size={14} className="text-brand-cyan/80" />
          <span>bash - anchal@dev</span>
        </div>
        <div className="w-12" />
      </div>

      <div className="p-6 min-h-[220px] font-mono text-sm leading-relaxed text-gray-300 select-none text-left">
        {lines.map((line, idx) => {
          let textClass = 'text-gray-300';
          if (line.startsWith('$')) {
            textClass = 'text-brand-cyan font-bold';
          } else if (line.startsWith('»')) {
            textClass = 'text-gray-400 text-xs';
          } else if (line.startsWith('Success')) {
            textClass = 'text-green-400 font-bold';
          }

          return (
            <div key={idx} className={`${textClass} mb-2`}>
              {line}
            </div>
          );
        })}

        {isTyping && <span className="terminal-cursor" />}

        {completed && (
          <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-xs text-gray-500">Press reload to re-run the build sequence</span>
            <button
              onClick={runTerminal}
              data-cursor="pointer"
              className="flex items-center gap-1.5 px-3 py-1 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/20 rounded text-brand-cyan text-xs font-semibold transition-all duration-300"
            >
              <RotateCcw size={12} />
              Re-run Build
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveTerminal;
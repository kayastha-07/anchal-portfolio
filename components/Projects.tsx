import React, { useState } from 'react';
import type { Project } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useTilt } from '../hooks/useTilt';
import { useMousePosition } from '../hooks/useMousePosition';
import { Github, ExternalLink, Sparkles } from 'lucide-react';

const projectsData: Project[] = [
  {
    title: 'AI Sign Language Translation',
    description: "Developed an AI-powered system that translates sign language into text and speech in real time, improving accessibility for the hearing-impaired. Built using computer vision and deep learning models, this system was engineered for the Smart India Hackathon and optimized for low-latency web environments.",
    tags: ['Python', 'OpenCV', 'TensorFlow', 'AI/ML'],
    image: 'https://picsum.photos/seed/signlang/800/500',
    githubUrl: 'https://github.com/kayastha-07',
    liveUrl: "https://ai-signbridge.pages.dev",
    badge: 'Featured Hackathon Build',
  },
  {
    title: 'ContextWeave',
    description: "A production-grade behavioral intelligence SaaS built end-to-end with FastAPI and deployed live on Railway. Ships with custom sliding-window rate limiting, email OTP authentication via Resend, NumPy-powered behavioral forecasting, a full admin dashboard, and a polished landing page — a real, running product, not a tutorial clone.",
    tags: ['FastAPI', 'Python', 'NumPy', 'Railway'],
    image: '/projects/contextweave.png',
    githubUrl: 'https://github.com/kayastha-07/contextweave-ai',
    liveUrl: 'https://contextweave-production.up.railway.app/',
    badge: 'Live Production SaaS',
  },
  {
    title: 'Quantum Portfolio Website',
    description: 'An Awwwards-inspired, highly interactive developer portfolio featuring custom canvas-based particle simulations, 3D card tilt effects, magnetic cursor interactions, and a Supabase-backed contact system.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Supabase'],
    image: 'https://picsum.photos/seed/portfolio/800/500',
    githubUrl: 'https://github.com/kayastha-07',
    liveUrl: '#',
  },
  {
    title: 'Weather Intelligence Dashboard',
    description: 'A responsive weather application built with React that pulls real-time weather analytics and renders forecasting cards.',
    tags: ['React', 'Rest API', 'JavaScript', 'CSS Grid'],
    image: 'https://picsum.photos/seed/weather/800/500',
    githubUrl: 'https://github.com/kayastha-07',
    liveUrl: '#',
  },
  {
    title: 'E-commerce System Clone',
    description: 'A functional clone of an e-commerce platform built with modular vanilla JS to establish clean architecture principles.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'UX/UI'],
    image: 'https://picsum.photos/seed/ecommerce/800/500',
    githubUrl: 'https://github.com/kayastha-07',
    liveUrl: '#',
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

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const tilt = useTilt(6, 1.02);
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
      className="glass-card spotlight-card overflow-hidden border border-white/5 bg-white/[0.01] rounded-2xl group flex flex-col justify-between"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent z-10 opacity-60" />
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover grayscale brightness-[0.85] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-lg font-display font-bold tracking-tight text-white group-hover:text-brand-cyan transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[9px] font-mono tracking-wider uppercase bg-white/5 border border-white/5 text-gray-400 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            <Github size={14} /><span>Source</span>
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="flex items-center gap-1.5 text-xs text-brand-cyan hover:text-white transition-colors">
              <ExternalLink size={14} /><span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const FeaturedProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref as any}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setParallaxOffset({
          x: (e.clientX - rect.left - rect.width / 2) * 0.02,
          y: (e.clientY - rect.top - rect.height / 2) * 0.02,
        });
      }}
      onMouseLeave={() => setParallaxOffset({ x: 0, y: 0 })}
      className={`glass-card p-6 md:p-10 border border-white/5 bg-white/[0.01] rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="lg:col-span-7 overflow-hidden rounded-2xl relative aspect-[16/10] bg-black/40 border border-white/5">
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out scale-105"
          style={{ transform: `translate3d(${parallaxOffset.x}px, ${parallaxOffset.y}px, 0)` }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          />
        </div>
        <div className="absolute top-4 left-4 bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
          <Sparkles size={10} className="animate-spin" />
          {project.badge ?? 'Featured Project'}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6 text-left">
        <h3 className="text-2xl md:text-3xl font-display font-black tracking-tight text-white leading-none">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed font-light">{project.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] font-mono tracking-widest uppercase border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan px-3 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-6 pt-6 border-t border-white/5">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="px-6 py-2.5 bg-brand-cyan hover:bg-brand-cyan/90 text-black font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-[0_4px_15px_rgba(0,217,255,0.2)]">
              Live Preview
            </a>
          )}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" data-cursor="pointer" className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors">
            <Github size={16} /><span>GitHub Repository</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const featuredProjects = projectsData.slice(0, 2);
  const items = projectsData.slice(2);

  return (
    <SectionWrapper>
      <section id="projects" className="py-32 relative">
        <div className="max-w-5xl mx-auto px-6 space-y-20 relative z-10">
          <div className="flex flex-col space-y-4">
            <span className="text-xs font-bold tracking-widest text-brand-purple uppercase">// 03 . PORTFOLIO</span>
            <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white leading-none">FEATURED WORK</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-brand-cyan to-brand-purple rounded" />
          </div>

          <div className="space-y-12">
            {featuredProjects.map((project, idx) => (
              <FeaturedProjectCard key={idx} project={project} />
            ))}
          </div>

          <div className="space-y-6 pt-10">
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-gray-500 border-b border-white/5 pb-2">ADDITIONAL ARTIFACTS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {items.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
};

export default Projects;
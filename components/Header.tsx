import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Hire Me', href: '#freelance' },
  { name: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/35 border-b border-white/5 backdrop-blur-md shadow-lg shadow-black/25'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-cyan transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav className="container mx-auto flex items-center justify-between px-6 py-4 md:px-12">
        <a
          href="#"
          data-cursor="pointer"
          className="text-lg font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple"
        >
          AKS.dev
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-cursor="pointer"
              className="text-xs font-semibold text-gray-400 hover:text-white uppercase tracking-widest transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-[-6px] left-1/2 w-0 h-[1.5px] bg-brand-cyan group-hover:w-full group-hover:left-0 transition-all duration-300" />
            </a>
          ))}
          <a
            href="/Anchal_Kumar_Shrivastav_Resume.docx"
            download="Anchal_Kumar_Shrivastav_Resume.docx"
            data-cursor="pointer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-black bg-brand-cyan hover:bg-white uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300"
          >
            <Download size={12} />
            Resume
          </a>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="text-gray-300 hover:text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 w-full h-screen bg-[#030303]/98 backdrop-blur-xl z-50 transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        } md:hidden`}
      >
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <span className="text-md font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-purple">
            AKS.dev
          </span>
          <button onClick={() => setIsMenuOpen(false)} className="text-gray-300">
            <X size={26} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-full -mt-20 space-y-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-display font-bold tracking-wider text-gray-300 hover:text-brand-cyan transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Anchal_Kumar_Shrivastav_Resume.docx"
            download="Anchal_Kumar_Shrivastav_Resume.docx"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex items-center gap-2 text-lg font-display font-bold tracking-wider text-black bg-brand-cyan hover:bg-white px-8 py-3 rounded-full transition-all duration-300"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
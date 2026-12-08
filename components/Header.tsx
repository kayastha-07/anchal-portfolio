import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { achievementsAnchor } from './Achievements';

const links = [
  ['Work', '#projects'],
  ['Experience', '#experience'],
  ['Achievements', achievementsAnchor],
  ['About', '#about'],
  ['Stack', '#skills'],
  ['Lab', '#lab'],
  ['Services', '#freelance'],
  ['Contact', '#contact'],
] as const;

const Header = ({ isAchievementsPage }: { isAchievementsPage: boolean }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    let stops: { id: string; top: number }[] = [];
    let range = 0, offset = 0, lastActive = '';
    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      const progress = range > 0 ? Math.min(1, Math.max(0, y / range)) : 0;
      headerRef.current?.style.setProperty('--progress', String(progress));
      let id = '';
      for (const stop of stops) {
        if (stop.top > y + offset) break;
        id = stop.id;
      }
      const active = id === 'case-studies' ? '#projects'
        : id === 'capabilities' ? '#skills'
        : id === 'certificates' ? '#about' : '#' + id;
      if (lastActive !== active) { lastActive = active; setActiveSection(active); }
    };
    const updateProgress = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => {
      range = document.documentElement.scrollHeight - innerHeight;
      offset = (headerRef.current?.offsetHeight ?? 0) + Math.min(160, innerHeight / 4);
      stops = sections.map(section => ({ id: section.id, top: section.getBoundingClientRect().top + scrollY }));
      updateProgress();
    };
    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    measure();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }}>
      <div className="site-nav wrap">
        <a className="wordmark" href={isAchievementsPage ? '/' : '#home'} aria-label="AKS.dev home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-symbol" aria-hidden="true">&gt;_</span>
          AKS<span>.dev</span>
        </a>
        <button
          type="button"
          ref={menuButtonRef}
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="portfolio-nav"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className="nav-links" id="portfolio-nav" aria-label="Portfolio" data-open={menuOpen}>
          {links.map(([label, href]) => (
            <a
              key={href}
              href={isAchievementsPage && href !== achievementsAnchor ? `/${href}` : href}
              aria-current={isAchievementsPage && href === achievementsAnchor ? 'page' : activeSection === href ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-resume" data-magnetic href="/Anchal_Kumar_Shrivastav_Resume.docx" download><Download size={14} /> Résumé</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

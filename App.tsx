import { useEffect, useLayoutEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Capabilities from './components/Capabilities';
import CaseStudies from './components/CaseStudies';
import Lab from './components/Lab';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Achievements, { achievementsPath } from './components/Achievements';
import FreelancePricing from './components/FreelancePricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { SketchbookProvider } from './components/Sketchbook';

const App = () => {
  const standalone = window.location.pathname.replace(/\/(?:index\.html)?$/, '') === achievementsPath;

  useLayoutEffect(() => {
    // Cross-page fragments can be resolved before React mounts their sections.
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const needsFragment = !navigation || navigation.type === 'navigate'
      || (navigation.type === 'reload' && window.scrollY === 0);
    if (window.location.hash && needsFragment) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        if (target.tabIndex < 0) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  }, []);

  useEffect(() => {
    if (standalone) {
      document.title = 'Achievements | Anchal Kumar Shrivastav';
      return;
    }

    const scrollToContact = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault();
        const contact = document.getElementById('contact');
        contact?.scrollIntoView();
        contact?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', scrollToContact);
    return () => window.removeEventListener('keydown', scrollToContact);
  }, [standalone]);

  return (
    <div className="site">
      <CustomCursor />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header isAchievementsPage={standalone} />
      <main id="main-content" tabIndex={-1}>
        {standalone ? <Achievements standalone /> : (
          <SketchbookProvider>
            <Hero />
            <Projects />
            <CaseStudies />
            <Experience />
            <Achievements />
            <About />
            <Skills />
            <Capabilities />
            <Lab />
            <Certificates />
            <FreelancePricing />
            <Contact />
          </SketchbookProvider>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;

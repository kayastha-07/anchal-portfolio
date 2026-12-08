import { Activity, ArrowDownRight, ArrowUpRight, CircuitBoard, Download, Mail, ScanLine, Trophy } from 'lucide-react';
import Sketchbook, { NameStroke } from './Sketchbook';
import './hero.css';

const Hero = () => (
  <section id="home" className="workstation-hero" aria-labelledby="intro-name">
    <div className="hero-pin">
      <div className="wrap workstation-hero__layout">
        <div className="workstation-hero__intro">
          <p className="workstation-hero__status">
            <span aria-hidden="true" /> Open to software engineering internships &amp; freelance
          </p>
          <div className="sketch-name"><h1 id="intro-name" aria-label="Anchal Kumar Shrivastav">
            <span className="name-mask" aria-hidden="true"><span>Anchal</span>{' '}<span>Kumar</span></span>
            <em className="name-mask" aria-hidden="true"><span>Shrivastav.</span></em>
          </h1><NameStroke /></div>
          <p className="workstation-hero__role">Full-stack developer · AI &amp; ML student</p>
          <p className="workstation-hero__bio">
            I turn ideas into working software, from real-time sign language
            translation to the forecasting tools behind ContextWeave.
          </p>
          <div className="workstation-hero__actions">
            <a className="workstation-hero__primary" href="#contextweave-study" data-magnetic>
              View ContextWeave <ArrowDownRight aria-hidden="true" size={17} />
            </a>
            <a className="workstation-hero__contact" href="/Anchal_Kumar_Shrivastav_Resume.pdf" download>
              <Download aria-hidden="true" size={16} /> Résumé (PDF)
            </a>
            <a className="workstation-hero__contact" href="#contact">
              <Mail aria-hidden="true" size={16} /> Get in touch
            </a>
          </div>
          <a href="#achievements" className="workstation-hero__wins">
            <Trophy aria-hidden="true" size={14} /> Two first-prize wins <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
        <Sketchbook />
      </div>
      <nav className="wrap hero-directory" aria-label="Explore the engineering work">
        <a href="#contextweave"><Activity /><span><small>Behavioral forecasting</small><strong>ContextWeave</strong></span><ArrowDownRight /></a>
        <a href="#signbridge"><ScanLine /><span><small>Computer vision</small><strong>AI SignBridge</strong></span><ArrowDownRight /></a>
        <a href="#skills"><CircuitBoard /><span><small>Tools &amp; implementation</small><strong>Engineering stack</strong></span><ArrowDownRight /></a>
      </nav>
    </div>
  </section>
);

export default Hero;

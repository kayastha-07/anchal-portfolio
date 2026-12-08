import { useState } from 'react';
import { ArrowDownRight, FlipHorizontal2 } from 'lucide-react';
import SketchFrame from './SketchFrame';

const About = () => {
  const [turned, setTurned] = useState(false);
  return (
    <section id="about" className="section wrap">
      <div className="about-panel">
        <figure className="profile-photo portrait-print" data-turned={turned}>
          <div className="portrait-paper">
            <img src="/profile-preview.webp" alt="Anchal Kumar Shrivastav" width="810" height="793" loading="lazy" decoding="async" />
            <p id="portrait-inscription" hidden={!turned}>In April 2026, I showed ContextWeave running live to judges and faculty at our university’s Project Expo.</p>
            <SketchFrame />
            <button type="button" className="portrait-turn" aria-controls="portrait-inscription" aria-expanded={turned}
              onClick={() => setTurned(!turned)}><FlipHorizontal2 size={14} aria-hidden="true"/>{turned ? 'Show portrait' : 'Turn print over'}</button>
          </div>
          <figcaption>Anchal Kumar Shrivastav</figcaption>
        </figure>
        <div className="profile-notes">
          <header className="section-heading">
            <p className="eyebrow">Developer profile</p>
            <h2 className="section-title">Behind the code.</h2>
          </header>
          <p className="profile-lead">I like taking a model out of a notebook and turning it into something people can use.</p>
          <p>I’m a second-year B.Tech CSE student specializing in AI and Machine Learning at SDGI Global University in Ghaziabad. My work spans computer vision, Python APIs, and the interfaces that make their results understandable.</p>
          <div className="profile-now">
            <h3>Now</h3>
            <dl className="profile-facts">
              <div><dt>Studying</dt><dd>B.Tech CSE, AI &amp; Machine Learning</dd></div>
              <div><dt>Exploring</dt><dd>Machine learning and computer vision</dd></div>
              <div><dt>Open to</dt><dd>Software engineering internships and freelance work</dd></div>
            </dl>
          </div>
          <div className="profile-links">
            <a className="text-link" href="#skills">Technical stack <ArrowDownRight size={16} /></a>
            <a className="text-link" href="#certificates">Certificates <ArrowDownRight size={16} /></a>
            <a className="text-link" href="#lab">Engineering lab <ArrowDownRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

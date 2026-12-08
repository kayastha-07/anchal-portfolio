import type { ExperienceItem } from '../types';

const educationData: ExperienceItem[] = [
  {
    role: 'B.Tech in Computer Science & Engineering (AI/ML)',
    company: 'SDGI Global University, Ghaziabad',
    period: '2025 - Present',
    description: 'Pursuing research-oriented undergraduate studies with specialized coursework in machine learning modeling, computer vision, data engineering, and foundational algorithms.',
  },
  {
    role: 'Senior Secondary Education (Class XII)',
    company: 'Physics, Chemistry & Mathematics',
    period: 'Completed 2025',
    description: 'Focused academic training in Physics, Chemistry, and Advanced Mathematics, building core analytical and logical structures for engineering.',
  },
];

const workData: ExperienceItem[] = [
  {
    role: 'Founder & Full-Stack Engineer — ContextWeave',
    company: 'Self-Founded SaaS Product',
    period: '2025 - Present',
    description: 'Architected and shipped ContextWeave — a production-grade behavioral intelligence SaaS built with FastAPI and deployed on Railway. Features include sliding-window rate limiting, email verification codes via Resend, NumPy behavioral forecasting, an admin dashboard, and a polished landing page.',
  },
  {
    role: 'Smart India Hackathon — AI Sign Language System',
    company: 'National-Level Hackathon Participant',
    period: '2025',
    description: 'Built an AI-powered real-time sign language translation system using OpenCV and TensorFlow for the Smart India Hackathon. Engineered for low-latency web environments, translating gestures to text and speech to improve accessibility for the hearing-impaired.',
  },
  {
    role: 'Project Expo — ContextWeave Presenter',
    company: 'SDGI Global University / Innovation Council & CSI',
    period: 'April 2026',
    description: "Selected to present ContextWeave at the university Project Expo 2026, in association with the Institution's Innovation Council and Computer Society of India. Demonstrated the live product to industry judges and faculty.",
  },
];

const Experience = () => (
  <section id="experience" className="section wrap">
    <header className="section-heading">
      <p className="eyebrow">Engineering milestones</p>
      <h2 className="section-title">Experience &amp; education.</h2>
      <a className="journey-note" href="#achievements">
        <svg viewBox="0 0 42 26" aria-hidden="true"><path d="M2 3C4 17 22 22 38 16m-8 -4 9 4 -6 8"/></svg>
        I took first prize with ContextWeave at TECH X INNOVATION 2026.
      </a>
    </header>
    <div className="timeline-grid">
      {[{ title: 'Project experience', items: workData }, { title: 'Education', items: educationData }].map(({ title, items }) => (
        <div key={title}>
          <h3 className="column-title">{title}</h3>
          <ol className="timeline">
            {items.map((item, index) => (
              <li key={item.role}>
                <details open={index === 0}>
                  <summary><span className="timeline-date">{item.period}</span><strong>{item.role}</strong></summary>
                  <p className="timeline-org">{item.company}</p>
                  <p>{item.description}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;

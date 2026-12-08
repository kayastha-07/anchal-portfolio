import { ArrowUpRight } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  thumbnail: string;
  description: string;
}

const certificatesData: Certificate[] = [
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co. (via Forage)',
    date: 'March 30, 2026',
    image: '/certificates/jpmorgan-forage.png',
    thumbnail: '/certificates/jpmorgan-forage-preview.webp',
    description: 'Completed a virtual job simulation covering project setup, Kafka integration, H2 database integration, and REST API development.',
  },
  {
    title: 'Online Coding Competition',
    issuer: 'Tech Wave Club, School of Engineering & Technology',
    date: 'April 27, 2026',
    image: '/certificates/techwave-quiz.png',
    thumbnail: '/certificates/techwave-quiz-preview.webp',
    description: 'Completed an online coding quiz competition, conducted in association with SDGI Global University.',
  },
  {
    title: 'Project Expo 2026 — Participation',
    issuer: 'SDGI Global University, Ghaziabad',
    date: 'April 30, 2026',
    image: '/certificates/expo-2026.jpeg',
    thumbnail: '/certificates/expo-2026-preview.webp',
    description: "Presented ContextWeave as part of Team ContextWeave at the university's Project Expo, in association with the Institution's Innovation Council and Computer Society of India.",
  },
];

const Certificates = () => (
  <section id="certificates" className="section wrap">
    <header className="section-heading">
      <p className="eyebrow">Credentials</p>
      <h2 className="section-title">Certificates<span>.</span></h2>
    </header>
    <div className="certificate-grid">
      {certificatesData.map(cert => (
        <article className="surface certificate" key={cert.title}>
          <a className="certificate-image" href={cert.image} target="_blank" rel="noreferrer" aria-label={`View certificate for ${cert.title}`}>
            <img src={cert.thumbnail} alt="" loading="lazy" decoding="async" />
            <span><ArrowUpRight size={19} /></span>
          </a>
          <div className="certificate-details">
            <p className="timeline-date">{cert.date}</p>
            <h3>{cert.title}</h3>
            <p className="timeline-org">{cert.issuer}</p>
            <p>{cert.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Certificates;

import { ArrowRight, Braces, CloudSun, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { Project } from '../types';
import ProjectReel, { ProjectLinks, ProjectStack, type FeaturedCase } from './ProjectReel';
import './projects.css';

type CaseStudy = Project & { category: string; icon?: typeof Braces; stages?: string[] };

const featured: [FeaturedCase, FeaturedCase] = [
  {
    slug: 'contextweave',
    title: 'ContextWeave',
    shortTitle: 'ContextWeave',
    category: 'Behavioral intelligence SaaS',
    description: 'A full-stack product that turns daily notes into behavioral trends and forecasts. I built the FastAPI backend, email verification, a NumPy forecasting pipeline, and an admin dashboard.',
    tags: ['FastAPI', 'Python', 'NumPy', 'Railway'],
    image: '/projects/contextweave.png',
    thumbnail: '/projects/contextweave-preview.webp',
    smallThumbnail: '/projects/contextweave-768.webp',
    thumbnailWidth: 1550,
    imageAlt: 'ContextWeave landing page for daily-note analysis and behavioral forecasts',
    width: 1866,
    height: 845,
    githubUrl: 'https://github.com/kayastha-07/contextweave-ai',
    liveUrl: 'https://contextweave-production.up.railway.app/',
    badge: 'First Prize · TECH X INNOVATION 2026',
  },
  {
    slug: 'signbridge',
    title: 'AI Sign Language Translation',
    shortTitle: 'AI SignBridge',
    image: '/projects/signbridge.webp',
    thumbnail: '/projects/signbridge.webp',
    smallThumbnail: '/projects/signbridge-768.webp',
    thumbnailWidth: 1440,
    imageAlt: 'AI SignBridge guest view showing its real-time hand gesture recognition feature',
    width: 1440,
    height: 850,
    category: 'Computer vision',
    description: 'A Smart India Hackathon project that translates sign language into text and speech in real time to improve accessibility.',
    tags: ['Python', 'OpenCV', 'TensorFlow'],
    liveUrl: 'https://ai-signbridge.pages.dev',
    stages: ['Sign input', 'OpenCV + TensorFlow', 'Text & speech'],
  },
];

const projects: CaseStudy[] = [
  {
    title: 'Portfolio Website',
    category: 'Frontend development',
    description: 'My developer portfolio, built with React and TypeScript. It pairs a responsive interface with a Supabase-backed contact form.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    icon: Braces,
    stages: ['React interface', 'Contact API', 'Supabase'],
  },
  {
    title: 'Weather Intelligence Dashboard',
    category: 'Data visualization',
    description: 'A responsive dashboard that fetches current weather data and presents forecasts in readable cards.',
    tags: ['React', 'REST API', 'JavaScript', 'CSS Grid'],
    icon: CloudSun,
    stages: ['Weather API', 'React', 'Forecast cards'],
  },
  {
    title: 'E-commerce System Clone',
    category: 'JavaScript application',
    description: 'An e-commerce interface built with modular vanilla JavaScript to explore storefront interactions and code organization.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    icon: ShoppingBag,
    stages: ['JavaScript modules', 'Storefront interactions'],
  },
];

const ProjectRecord = ({ project, initiallyOpen }: { project: CaseStudy; initiallyOpen: boolean }) => {
  const Icon = project.icon ?? Braces;
  const stages = project.stages ?? [];
  return (
    <details className="work-record" open={initiallyOpen} name="portfolio-projects">
      <summary data-cursor="project" data-cursor-label="Details">
        <span className="work-record-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
        <h3>{project.title}</h3>
        <span className="work-record-toggle" aria-hidden="true"><Plus size={15} /><Minus size={15} /></span>
      </summary>
      <div className="work-record-body">
        <div className="work-record-description">
          <p className="work-category">{project.category}</p>
          <p className="work-description">{project.description}</p>
          <ProjectStack tags={project.tags} />
          {(project.githubUrl || project.liveUrl) && <ProjectLinks project={project} />}
        </div>
        <ol className="work-pipeline" aria-label={`${project.title} workflow`}>
          {stages.map((stage, index) => (
            <li key={stage}>
              <span className="work-stage-mark" aria-hidden="true" />{stage}
              {index < stages.length - 1 && <ArrowRight className="work-flow-arrow" size={13} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
};

const Projects = () => (
  <section id="projects" className="section wrap work-section" aria-labelledby="work-title">
    <header className="work-heading">
      <h2 id="work-title">Selected work<span>.</span></h2>
      <span className="work-count">{projects.length + featured.length} projects</span>
    </header>
    <ProjectReel projects={featured} />
    <div className="work-index">
      <div className="work-index-label"><Braces size={17} aria-hidden="true" /> Project index</div>
      <ul className="work-records" aria-label="More projects">
        {projects.map((project, index) => (
          <li key={project.title}>
            <ProjectRecord project={project} initiallyOpen={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;

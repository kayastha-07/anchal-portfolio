import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Expand, Github, Pencil, Trophy, X } from 'lucide-react';
import ProjectSketch from './ProjectSketch';
import SketchFrame from './SketchFrame';
import type { Project } from '../types';
import { smoothStep, useScrollStage } from '../hooks/useScrollStage';

export interface FeaturedCase extends Project {
  slug: string;
  shortTitle: string;
  liveUrl: string;
  category: string;
  image: string;
  thumbnail: string;
  smallThumbnail: string;
  thumbnailWidth: number;
  imageAlt: string;
  width: number;
  height: number;
  stages?: string[];
}

export const ProjectStack = ({ tags }: { tags: string[] }) => (
  <ul className="work-stack" aria-label="Technologies">
    {tags.map(tag => <li key={tag}>{tag}</li>)}
  </ul>
);

export const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="work-links">
    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" data-magnetic>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
    {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" /> Source code</a>}
  </div>
);

const BrowserFrame = ({ project }: { project: FeaturedCase }) => (
  <span className="work-window">
    <span className="work-window-bar" aria-hidden="true">
      <span className="work-window-leds"><i /><i /><i /></span>
      <span>{new URL(project.liveUrl).hostname}</span>
    </span>
    <span className="project-sheet">
    <img src={project.thumbnail} srcSet={`${project.smallThumbnail} 768w, ${project.thumbnail} ${project.thumbnailWidth}w`}
      sizes="auto, (max-width: 43rem) 88vw, (max-width: 58rem) 49vw, min(56vw, 44rem)"
      alt="" width={project.width} height={project.height} loading="lazy" decoding="async"
      onLoad={event => event.currentTarget.parentElement?.setAttribute('data-image-ready', '')} />
    <ProjectSketch forecast={project.slug === 'contextweave'}/>
    </span>
  </span>
);

const InspectButton = ({ project, onOpen, className = '' }: {
  project: FeaturedCase; onOpen: (project: FeaturedCase, event: MouseEvent<HTMLButtonElement>) => void; className?: string;
}) => (
  <button type="button" className={`project-inspect ${className}`} data-cursor="project" data-cursor-label="Inspect"
    aria-label={`Inspect preview of ${project.shortTitle}`} aria-haspopup="dialog" onClick={event => onOpen(project, event)}>
    <span className="work-inspect"><Expand size={13} aria-hidden="true" /> Inspect preview</span>
  </button>
);

const ProjectReel = ({ projects }: { projects: readonly [FeaturedCase, FeaturedCase] }) => {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const [enlarged, setEnlarged] = useState<FeaturedCase | null>(null);
  const [views, setViews] = useState<Record<string, 'sketch' | 'build'>>({});

  const sketchToggle = (project: FeaturedCase) => (
    <button type="button" className="sketch-toggle" aria-label={`Layout sketch of ${project.shortTitle}`}
      aria-pressed={views[project.slug] === 'sketch'}
      onClick={() => setViews(current => ({ ...current, [project.slug]: current[project.slug] === 'sketch' ? 'build' : 'sketch' }))}>
      <Pencil size={13} aria-hidden="true"/> Layout sketch
    </button>
  );

  function inspectReel(current: FeaturedCase, event: MouseEvent<HTMLButtonElement>) {
    // Both slides can be under the pointer during the handoff. Keyboard activation
    // follows the chapter announced by the button's accessible name.
    const clicked = event.detail > 0
      ? document.elementsFromPoint(event.clientX, event.clientY)
          .find((element): element is HTMLElement => element instanceof HTMLElement && element.hasAttribute('data-product'))?.dataset.product
      : undefined;
    setEnlarged(projects.find(project => project.slug === clicked) ?? current);
  }

  const draw = useCallback((element: HTMLElement, p: number) => {
    const slide = smoothStep((p - .3) / .42);
    // Move the two product windows on one track. Only the current spread and its
    // progress rail need compositing; the case-study copy scrolls normally.
    element.style.setProperty('--reel-x', `${-50 * slide}%`);
    element.style.setProperty('--reel-progress', String(p));
    element.style.setProperty('--first-wipe', `${18 + 82 * smoothStep(p / .24)}%`);
    element.style.setProperty('--second-wipe', `${12 + 88 * smoothStep((p - .56) / .3)}%`);
    element.style.setProperty('--first-scale', String(.88 + .16 * smoothStep(p / .5)));
    element.style.setProperty('--first-angle', `${-8 + 8 * smoothStep(p / .45)}deg`);
    element.style.setProperty('--second-scale', String(.88 + .14 * smoothStep((p - .45) / .55)));
    const next = slide < .5 ? 0 : 1;
    if (activeRef.current !== next) {
      activeRef.current = next;
      setActive(next);
    }
  }, []);
  useScrollStage(track, stage, draw);

  useEffect(() => {
    if (!track.current || !('IntersectionObserver' in window)) return;
    const media = track.current.querySelectorAll<HTMLElement>('.case-chapter__media');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-arrived', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: .3 });
    media.forEach(node => { node.setAttribute('data-watched', ''); observer.observe(node); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (enlarged && !dialog.current?.open) dialog.current?.showModal();
  }, [enlarged]);

  return (
    <>
      <div className="case-reel" ref={track}>
        <div className="case-reel__stage" ref={stage}>
          <div className="case-reel__frame">
            <span className="case-reel__track" aria-hidden="true">
              {projects.map(project => (
                <span className="case-reel__slide" key={project.slug} data-product={project.slug} data-view={views[project.slug]}>
                  <BrowserFrame project={project} />
                </span>
              ))}
            </span>
            <InspectButton className="case-reel__viewer" project={projects[active]} onOpen={inspectReel} />
            <SketchFrame />
            {sketchToggle(projects[active])}
          </div>
          <nav className="case-reel__nav" aria-label="Featured projects">
            {projects.map((project, index) => (
              <a key={project.slug} href={`#${project.slug}`} aria-current={active === index ? 'step' : undefined}>
                <span aria-hidden="true" />{project.shortTitle}
              </a>
            ))}
          </nav>
        </div>
        <div className="case-reel__chapters">
          {projects.map(project => (
            <article id={project.slug} key={project.slug} className="case-chapter" aria-labelledby={project.slug + '-title'}>
              <div className="case-chapter__media" data-view={views[project.slug]}>
                <BrowserFrame project={project} />
                <InspectButton project={project} onOpen={setEnlarged} />
                <SketchFrame />
                {sketchToggle(project)}
              </div>
              <div className="case-copy">
                <p className="work-category">{project.category}</p>
                <h3 id={project.slug + '-title'}>{project.title}</h3>
                <p className="work-description">{project.description}</p>
                {project.stages && <p className="case-pipeline">{project.stages.join(' → ')}</p>}
                <ProjectStack tags={project.tags} />
                {project.badge && <a className="work-prize" href="#achievements"><Trophy size={15} aria-hidden="true" /> {project.badge}</a>}
                <a className="text-link work-study-link" href={`#${project.slug}-study`}>Read the case study <ArrowUpRight size={15} aria-hidden="true" /></a>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="work-dialog" aria-labelledby="work-dialog-title" onClose={() => setEnlarged(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {enlarged && (
          <div className="work-dialog-inner">
            <div className="work-dialog-bar">
              <span id="work-dialog-title">{enlarged.shortTitle} / Product preview</span>
              <button type="button" aria-label="Close project preview" onClick={() => dialog.current?.close()}><X size={18} /></button>
            </div>
            <img src={enlarged.image} alt={enlarged.imageAlt} width={enlarged.width} height={enlarged.height} decoding="async" />
          </div>
        )}
      </dialog>
    </>
  );
};

export default ProjectReel;

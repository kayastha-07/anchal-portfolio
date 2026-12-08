import { ArrowLeft, ArrowUpRight, Award, Trophy } from 'lucide-react';
import { useRef } from 'react';
import { smoothStep, useScrollStage } from '../hooks/useScrollStage';
import AwardMedallion from './AwardMedallion';

export const achievementsPath = '/achievements';
const achievementsId = 'achievements';
export const achievementsAnchor = `#${achievementsId}`;

function turnMedal(stage: HTMLElement, progress: number) {
  const turn = smoothStep((progress - .18) / .64);
  stage.style.setProperty('--medal-turn', `${-12 + 204 * turn}deg`);
  stage.style.setProperty('--medal-rise', `${Math.sin(turn * Math.PI) * -12}px`);
}

const Achievements = ({ standalone = false }: { standalone?: boolean }) => {
  const SectionHeading = standalone ? 'h1' : 'h2';
  const AwardHeading = standalone ? 'h2' : 'h3';
  const RoundsHeading = standalone ? 'h3' : 'h4';
  const track = useRef<HTMLDivElement>(null);
  const mint = useRef<HTMLDivElement>(null);
  useScrollStage(track, mint, turnMedal);

  return (
    <section id={achievementsId} aria-labelledby="achievements-title" className={`section wrap${standalone ? " awards-standalone" : ""}`}>
      {standalone && (
        <a href={`/${achievementsAnchor}`} className="text-link">
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </a>
      )}

      <header className="section-heading">
        <SectionHeading id="achievements-title" className="section-title">
          Achievements<span>.</span>
        </SectionHeading>
        <p className="section-intro">
          I earned two first prizes at SDGI Global University in 2026, one for ContextWeave at
          TECH X INNOVATION and one at the SET Internal Hackathon.
        </p>
        {!standalone && <a className="text-link awards-route" href={achievementsPath}>Open awards page <ArrowUpRight size={14} /></a>}
      </header>

      <div className="awards-sequence" ref={track}>
        <div className="awards-stage" ref={mint}><AwardMedallion /></div>
        <div className="award-grid">
          <article className="surface award-card">
            <div className="award-badge">
              <Trophy size={16} aria-hidden="true" /> 1st Position · First Prize
            </div>
            <AwardHeading>
              TECH X INNOVATION 2026
            </AwardHeading>
            <p>
              Organized by the School of Computer Applications (SCA), SDGI Global University.
            </p>
            <dl>
              <div>
                <dt>Award recipient</dt>
                <dd>Anchal Kumar Shrivastava</dd>
              </div>
              <div>
                <dt>Course</dt>
                <dd>B.Tech CSE (Hons.) – AI &amp; ML, 2nd Year</dd>
              </div>
              <div>
                <dt>Winning project</dt>
                <dd>ContextWeave</dd>
              </div>
            </dl>
            <a href={standalone ? '/#contextweave-study' : '#contextweave-study'} className="text-link">
              Read the ContextWeave case study <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="surface award-card">
            <div className="award-badge">
              <Award size={16} aria-hidden="true" /> First Prize · Hackathon Winner
            </div>
            <AwardHeading>
              SET Internal Hackathon 2026
            </AwardHeading>
            <time dateTime="2026-11-20" className="timeline-date">20 November 2026</time>
            <p>
              Organized by the School of Engineering &amp; Technology (SET), SDGI Global University, and
              conducted by TechWaves Club, SET. Teams received predefined problem statements at the start
              of the first round.
            </p>
            <dl>
              <div>
                <dt>Award recipient</dt>
                <dd>Anchal Kumar Srivastava, B.Tech (Hons.), 2nd Year</dd>
              </div>
            </dl>
            <RoundsHeading className="rounds-title">Competition rounds</RoundsHeading>
            <ol>
              <li>Tech Architect</li>
              <li>Build It in 60</li>
              <li>Tech Rescue</li>
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Camera, Database, FileText, ScanLine, Server, Trophy, Volume2 } from 'lucide-react';
import { ForecastDemo } from './Capabilities';
import './portfolio-stories.css';

const contextSource = 'https://github.com/kayastha-07/contextweave-ai';
const pipeline = [
  { title: 'Write a note', icon: FileText, label: 'Jinja2 dashboard', code: 'POST /add-note', description: 'An example note might say “Focused for two hours, took a break, then finished the task.” FastAPI stores the signed-in user’s note in SQLite. The demo below starts from example scores.' },
  { title: 'Build a history', icon: Database, label: 'FastAPI + SQLite', code: 'GET /report', description: 'The report endpoint reads that user’s notes, runs the behavioral scoring pipeline, and saves a dated score to the user’s history. The scoring and forecasting are separate steps.' },
  { title: 'Forecast 3 days', icon: Server, label: 'NumPy', code: 'GET /forecast', description: 'The forecast endpoint reads the score history and fits a weighted line to the latest 14 recorded scores at most. It returns no predicted scores until it has at least three.' },
];

function Pipeline() {
  const [index, setIndex] = useState(0);
  const step = pipeline[index];
  return (
    <div className="study-pipeline">
      <h4>From note to forecast</h4>
      <div className="study-steps" role="group" aria-label="ContextWeave pipeline steps">
        {pipeline.map(({ title, icon: Icon }, i) => <button type="button" key={title} aria-pressed={index === i} onClick={() => setIndex(i)}><Icon size={17} aria-hidden="true" />{title}</button>)}
      </div>
      <div className="study-step-description" aria-live="polite">
        <p className="story-meta"><code>{step.code}</code><span>{step.label}</span></p>
        <p>{step.description}</p>
      </div>
      <dl className="study-decisions">
        <div><dt>Why weight recent scores?</dt><dd>A user’s recent pattern can differ from earlier entries. The fit gives recent scores more influence so the trend can respond to that change.</dd></div>
        <div><dt>Where it breaks down</dt><dd>A straight line can miss an abrupt change or a repeating pattern. The confidence label measures how spread out the past scores are. Checking forecast accuracy would require comparing predictions with later scores.</dd></div>
      </dl>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section wrap" aria-labelledby="case-studies-title">
      <header className="engineering-heading">
        <div><p className="eyebrow">Project walkthroughs</p><h2 className="section-title" id="case-studies-title">Inside the builds<span>.</span></h2></div>
        <a className="text-link" href="#signbridge-study">Go to SignBridge <ArrowDownRight size={15} aria-hidden="true" /></a>
      </header>

      <article id="contextweave-study" className="story" aria-labelledby="contextweave-study-title">
        <div className="story-lead">
          <div>
            <p className="eyebrow">Full-stack case study</p>
            <h3 id="contextweave-study-title">ContextWeave</h3>
            <p>I built the FastAPI backend, email verification, score forecasting, and admin dashboard for a product that turns daily notes into behavioral reports.</p>
          </div>
          <div className="story-links">
            <a className="text-link" href="#achievements"><Trophy size={16} aria-hidden="true" /> First prize · TECH X INNOVATION 2026</a>
            <a className="text-link" href={contextSource}>View source <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="story-grid"><Pipeline /><ForecastDemo /></div>
      </article>

      <article id="signbridge-study" className="story" aria-labelledby="signbridge-study-title">
        <div className="story-lead">
          <div>
            <p className="eyebrow">Computer vision case study</p>
            <h3 id="signbridge-study-title">AI SignBridge</h3>
            <p>I worked on real-time sign recognition for the Smart India Hackathon. The public prototype uses MediaPipe to track hand landmarks and simple rules to show candidate letters.</p>
          </div>
          <div className="story-links">
            <a className="text-link" href="https://ai-signbridge.pages.dev/webinside">Open the public demo <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="story-grid story-grid--sign">
          <figure className="sign-recording">
            <video controls playsInline preload="none" width="768" height="512" poster="/projects/signbridge-walkthrough-poster.webp"
              aria-label="SignBridge prototype walkthrough" data-cursor="native">
              <source src="/projects/signbridge-walkthrough.mp4" type="video/mp4" />
              <track kind="captions" src="/projects/signbridge-walkthrough.vtt" srcLang="en" label="English" default />
              <a href="/projects/signbridge-walkthrough.mp4">Download the walkthrough</a>
            </video>
            <figcaption>Silent capture of the public prototype. It labels a thumbs-up test image “A,” which shows how broad the rule is. The clip then shows the separate Speak field. <a href="https://colab.research.google.com/github/googlesamples/mediapipe/blob/main/examples/gesture_recognizer/python/gesture_recognizer.ipynb">MediaPipe test image</a></figcaption>
          </figure>
          <div className="study-pipeline">
            <h4>What the prototype does</h4>
            <ol className="sign-flow">
              <li><Camera size={18} aria-hidden="true" /><div><strong>Track a hand</strong><p>MediaPipe estimates landmarks from the camera feed.</p></div></li>
              <li><ScanLine size={18} aria-hidden="true" /><div><strong>Turn a gesture into text</strong><p>The public classifier checks finger positions for A or B and waits for a stable result before appending a letter.</p></div></li>
              <li><Volume2 size={18} aria-hidden="true" /><div><strong>Speak typed text</strong><p>The Speak button reads the text entered in its field through the browser’s speech synthesis.</p></div></li>
            </ol>
            <p className="study-limitation"><strong>Prototype limit</strong> The deployed recognizer covers two candidate letters. Changing hand orientation can change the simple finger-position checks.</p>
          </div>
        </div>
      </article>
    </section>
  );
}

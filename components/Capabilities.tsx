import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Camera, Database, Mail, ScanLine, Type } from 'lucide-react';

const samples = {
  Rising: [42, 47, 45, 53, 55, 59, 63],
  Steady: [61, 63, 60, 62, 61, 63, 62],
  Uneven: [78, 54, 68, 45, 59, 48, 54],
  'Two scores': [42, 47],
};

// Equivalent to the degree-one fit in ContextWeave's forecasting_engine.py.
// NumPy multiplies each residual by its weight before squaring it.
function forecast(history: number[]) {
  if (history.length < 3) return [];
  let mass = 0, sumX = 0, sumY = 0, sumXX = 0, sumXY = 0;
  history.forEach((score, x) => {
    const weight = (0.5 + 0.5 * x / (history.length - 1)) ** 2;
    mass += weight;
    sumX += weight * x;
    sumY += weight * score;
    sumXX += weight * x * x;
    sumXY += weight * x * score;
  });
  const slope = (mass * sumXY - sumX * sumY) / (mass * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / mass;
  return [0, 1, 2].map(i => Math.max(0, Math.min(100, slope * (history.length + i) + intercept)));
}

export function ForecastDemo() {
  const [pattern, setPattern] = useState<keyof typeof samples>('Rising');
  const past = samples[pattern], next = forecast(past);
  const x = (i: number) => 34 + i * 41;
  const y = (score: number) => 120 - score;
  const points = (data: number[], start: number) => data.map((v, i) => x(start + i) + ',' + y(v)).join(' ');
  return (
    <article className="forecast-case">
      <header><span className="case-file">ContextWeave / forecasting_engine.py</span><h4>Try the forecast</h4></header>
      <p>Choose a sample history to run the three-day forecast in your browser.</p>
      <div role="group" aria-label="Example score history" className="forecast-switch">
        {(Object.keys(samples) as (keyof typeof samples)[]).map(name => (
          <button type="button" key={name} aria-pressed={name === pattern} onClick={() => setPattern(name)}>{name}</button>
        ))}
      </div>
      <figure className="forecast-plot">
        <svg viewBox="0 0 436 148" role="img" aria-label={`${pattern} example. Past scores: ${past.join(', ')}. ${next.length ? 'Forecast: ' + next.map(v => v.toFixed(1)).join(', ') : 'Three scores are needed for a forecast.'}`}>
          <rect x="298" y="11" width="123" height="109" fill="#c7ebc9" opacity=".07" />
          {[0, 50, 100].map(v => <g key={v}><text x="24" y={y(v) + 3} textAnchor="end">{v}</text><path d={'M34 ' + y(v) + 'h380'} stroke="#52685a" strokeDasharray="2 5" /></g>)}
          <polyline points={points(past, 0)} fill="none" stroke="#b7f6c5" strokeWidth="2.4" />
          {next.length > 0 && <polyline points={points([past[past.length - 1], ...next], past.length - 1)} fill="none" stroke="#f2ca82" strokeWidth="2.4" strokeDasharray="5 4" />}
          {[...past, ...next].map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.3" fill={i < past.length ? '#b7f6c5' : '#f2ca82'} />)}
          <text x="34" y="140">{past.length} example scores</text><text x="303" y="140">3-day forecast</text>
        </svg>
        <figcaption aria-live="polite">{next.length ? <>Predicted scores <strong>{next.map(v => v.toFixed(1)).join(' / ')}</strong></> : <strong>Add a third score to generate a forecast.</strong>}</figcaption>
      </figure>
      <a href="https://github.com/kayastha-07/contextweave-ai/blob/main/forecasting_engine.py">Read the Python implementation <ArrowUpRight size={15} /></a>
    </article>
  );
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="wrap section capabilities" aria-labelledby="capabilities-title">
      <header className="engineering-heading"><div><p className="eyebrow">Implementation notes</p><h2 id="capabilities-title" className="section-title">Engineering capabilities<span>.</span></h2></div></header>
      <div className="capability-layout">
        <article className="capability-note">
          <span className="case-file">ContextWeave / data processing</span>
          <h3>Forecasting from notes</h3>
          <p>A NumPy regression turns recent scores into a three-day forecast. Take a sample note through the architecture and try a history with too little data.</p>
          <a className="text-link" href="#contextweave-study">Explore the case study <ArrowUpRight size={15} /></a>
        </article>
        <article className="capability-note">
          <span className="case-file">AI SignBridge / computer vision</span>
          <h3>Translating gestures</h3>
          <p>Connecting OpenCV and TensorFlow to text and speech gives a recognized gesture two ways to reach the person on the other side.</p>
          <div className="signal-flow"><span><Camera />Gesture</span><ArrowRight /><span><ScanLine />Recognition</span><ArrowRight /><span><Type />Output</span></div>
          <a className="text-link" href="#signbridge">Explore SignBridge <ArrowUpRight size={15} /></a>
        </article>
        <article className="capability-note">
          <span className="case-file">Portfolio / api/contact.ts</span>
          <h3>Delivering a message</h3>
          <p>The contact API verifies the submission, writes to Supabase and emails a notification. Either successful delivery path can preserve the enquiry.</p>
          <div className="delivery-path"><span>Verified message</span><div><span><Database size={14} /> Supabase row</span><span><Mail size={14} /> Email notification</span></div></div>
          <a className="text-link" href="#contact">Open the contact form <ArrowUpRight size={15} /></a>
        </article>
      </div>
    </section>
  );
}

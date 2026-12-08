import { createContext, useContext, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { ArrowUpRight, BookOpen, Pencil, RotateCcw } from 'lucide-react';
import './sketchbook.css';

type Point = [number, number];
type Stroke = Point[];
const sample: Stroke = Array.from({ length: 60 }, (_, i) => {
  const t = i / 59;
  return [30 + 240 * t, 40 - 24 * Math.sin(2 * Math.PI * t) * Math.sin(Math.PI * t) - 12 * t];
});
const initialVein: Stroke = [[0, 32], [60, 18], [135, 12], [210, 25], [280, 31]];
const maxPoints = 128;
const storageKey = 'portfolio-sketchbook-stroke-v1';
const SketchContext = createContext<{ stroke: Stroke | null; commit: (stroke: Stroke | null) => void }>({
  stroke: null, commit: () => {},
});

function readStroke(): Stroke | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
    if (Array.isArray(value) && value.length >= 2 && value.length <= maxPoints &&
      value.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) &&
        p[0] >= 0 && p[0] <= 300 && p[1] >= 0 && p[1] <= 64)) return value;
  } catch { /* The drawing also works when browser storage is unavailable. */ }
  return null;
}

export function SketchbookProvider({ children }: { children: ReactNode }) {
  const [stroke, setStroke] = useState<Stroke | null>(readStroke);
  function commit(next: Stroke | null) {
    setStroke(next);
    try {
      if (next) sessionStorage.setItem(storageKey, JSON.stringify(next));
      else sessionStorage.removeItem(storageKey);
    } catch { /* Keep the mark in memory for this visit. */ }
  }
  return <SketchContext.Provider value={{ stroke, commit }}>{children}</SketchContext.Provider>;
}

function inkPath(points: Stroke) {
  if (points.length < 2) return '';
  return 'M' + points.map(p => p.map(n => Math.round(n * 10) / 10).join(' ')).join('L');
}

// Fit any stroke, including a vertical one, inside a single petal. The original
// coordinates remain available for the signature at the beginning and end.
function petalVein(points: Stroke) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const left = Math.min(...xs), top = Math.min(...ys);
  const w = Math.max(...xs) - left, h = Math.max(...ys) - top;
  if (w === 0 && h === 0) return 'M0 -42h0';
  return inkPath(points.map(([x, y]) => {
    const along = w >= h ? (x - left) / Math.max(w, 1) : (y - top) / Math.max(h, 1);
    const crossSpan = w >= h ? h : w;
    const across = crossSpan > 0 ? ((w >= h ? y - top : x - left) / crossSpan) - .5 : 0;
    return [across * Math.min(crossSpan, 22) * Math.sin(Math.PI * along), -12 - along * 55];
  }));
}

function BotanicalPrint({ stroke }: { stroke: Stroke }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 300 278" className="botanical-print" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <g id={id + '-leaf'}>
          <path d="M0 0Q-31 -8 -48 -52Q-10 -44 0 0Z" fill="#d7e2c5" strokeWidth="1.4"/>
          <path d="M0 0Q-24 -27 -46 -50M-7 -9l-1 -13m-5 6 -13 -4m7 -3 -3 -13m-5 4 -11 -6m4 -2 -2 -6" strokeWidth=".9"/>
        </g>
        <g id={id + '-petal'}>
          <path d="M-2 -7C-10 -17 -22 -46 -16 -67C-14 -79 -7 -86 -3 -82Q1 -89 5 -82Q11 -84 15 -70C20 -47 11 -22 2 -7Z" fill="var(--petal-paper, #ecedd8)" strokeWidth="1.2"/>
          <path d="M-3 -12Q-20 -51 -10 -75M-4 -20Q-13 -52 -7 -71M4 -14Q17 -53 10 -72M6 -28Q13 -51 10 -62" strokeWidth=".65" opacity=".78"/>
          <path d={petalVein(stroke)} strokeWidth="1.4" className="botanical-vein"/>
        </g>
      </defs>
      <path d="M99 265Q157 227 171 109M103 265Q160 224 173 111M136 222Q190 211 211 168M150 191Q128 189 106 167" strokeWidth="1.65"/>
      <use href={'#' + id + '-leaf'} transform="translate(147 203) rotate(-15) scale(1.22 .86)"/>
      <use href={'#' + id + '-leaf'} transform="translate(174 201) rotate(71) scale(1.05 .87)"/>
      <use href={'#' + id + '-leaf'} transform="translate(131 232) rotate(-41) scale(.86 .63)"/>
      <use href={'#' + id + '-leaf'} transform="translate(197 188) rotate(31) scale(.58 .55)"/>
      <g transform="translate(174 98) rotate(8) scale(1 .91)"><g className="botanical-head" key={inkPath(stroke)}>
        {Array.from({ length: 12 }, (_, i) =>
          <use key={i} href={'#' + id + '-petal'} transform={`rotate(${i * 30}) scale(${i % 2 ? '.86 1' : '.95 .94'})`}/>)}
        <g className="botanical-inner">
          {Array.from({ length: 8 }, (_, i) =>
            <use key={i} href={'#' + id + '-petal'} transform={`rotate(${i * 45 + 12}) scale(.62 .71)`}/>)}
        </g>
        <circle r="14" fill="#ddb766" strokeWidth="1.3"/>
        {Array.from({ length: 44 }, (_, i) => {
          const r = Math.sqrt(i) * 1.82, a = i * 2.4;
          return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r=".85" fill="currentColor" stroke="none"/>;
        })}
      </g></g>
    </svg>
  );
}

export function NameStroke() {
  const { stroke } = useContext(SketchContext);
  return stroke && <svg className="name-ink" aria-hidden="true" viewBox="0 0 300 64" preserveAspectRatio="none">
    <path d={inkPath(stroke)}/>
  </svg>;
}

export function ContactImprint() {
  const { stroke } = useContext(SketchContext);
  return stroke && <figure className="contact-imprint">
    <svg viewBox="0 0 300 64" aria-hidden="true"><path d={inkPath(stroke)}/></svg>
    <figcaption>Your opening stroke <a href="#sketchbook">Back to the sketchbook <span aria-hidden="true">↗</span></a></figcaption>
  </figure>;
}

export default function Sketchbook() {
  const { stroke, commit } = useContext(SketchContext);
  const preview = useRef<SVGPathElement>(null);
  const drag = useRef<{ id: number; bounds: DOMRect; points: Stroke } | null>(null);
  const frame = useRef(0);
  const [notice, setNotice] = useState('');
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function append(event: PointerEvent<SVGSVGElement>) {
    const current = drag.current;
    if (!current || event.pointerId !== current.id) return;
    const { bounds, points } = current;
    const x = Math.max(0, Math.min(300, (event.clientX - bounds.left) * 300 / bounds.width));
    const y = Math.max(0, Math.min(64, (event.clientY - bounds.top) * 64 / bounds.height));
    const last = points.at(-1);
    if (last && Math.hypot(x - last[0], y - last[1]) < 1.5) return;
    if (points.length >= maxPoints) current.points = points.filter((_, i) => i % 2 === 0);
    current.points.push([x, y]);
    if (!frame.current) frame.current = requestAnimationFrame(() => {
      preview.current?.setAttribute('d', inkPath(drag.current?.points ?? []));
      frame.current = 0;
    });
  }
  function start(event: PointerEvent<SVGSVGElement>) {
    if (drag.current || !event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, bounds: event.currentTarget.getBoundingClientRect(), points: [] };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.setAttribute('data-drawing', '');
    append(event);
  }
  function end(event: PointerEvent<SVGSVGElement>, save: boolean) {
    if (drag.current?.id !== event.pointerId) return;
    append(event);
    const { points } = drag.current;
    drag.current = null;
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    preview.current?.removeAttribute('d');
    event.currentTarget.removeAttribute('data-drawing');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (save && points.length) {
      // A tap leaves one round ink dot. Repeating the point gives the SVG's
      // round line cap a drawable segment and retains the original location.
      commit(points.length === 1 ? [points[0], points[0]] : points);
      setNotice(points.length === 1 ? 'Your ink dot is in the flower.' : 'Your line is now in every petal.');
    }
  }
  return <section id="sketchbook" className="sketchbook" aria-labelledby="ink-title">
    <header className="sketch-binding"><span><BookOpen size={16} aria-hidden="true"/> Anchal’s sketchbook</span>
      <a href="#workstation">Open terminal <ArrowUpRight size={14} aria-hidden="true"/></a>
    </header>
    <div className="sketch-plate">
      <div className="sketch-typeset">
        <h2 id="ink-title">Ink in<br/><em>bloom.</em></h2>
        <p>Draw a line below. It becomes a vein in every petal.</p>
      </div>
      <BotanicalPrint stroke={stroke ?? initialVein}/>
    </div>
    <div className="sketch-tools">
      <div className="sketch-tools__bar">
        <span id="pad-label"><Pencil size={13} aria-hidden="true"/> Your stroke</span>
        <div><button type="button" onClick={() => { commit(sample); setNotice('Sample line applied to the flower.'); }}>Use sample</button>
        <button type="button" disabled={!stroke} aria-label="Clear stroke" onClick={() => { commit(null); setNotice('Stroke cleared.'); }}><RotateCcw size={14} aria-hidden="true"/></button></div>
      </div>
      <svg className="ink-pad" viewBox="0 0 300 64" preserveAspectRatio="none" aria-labelledby="pad-label" role="img"
        data-cursor="native" onPointerDown={start} onPointerMove={append} onPointerUp={e => end(e, true)}
        onPointerCancel={e => end(e, false)} onLostPointerCapture={e => end(e, false)}>
        <path className={stroke ? 'ink-pad__saved' : 'ink-pad__guide'} d={inkPath(stroke ?? sample)}/>
        <path className="ink-pad__preview" ref={preview}/>
      </svg>
      <p className="sr-only" role="status">{notice}</p>
    </div>
  </section>;
}

import { useState } from 'react';
import { ArrowUpRight, Mountain, Terminal } from 'lucide-react';
import InteractiveTerminal from './InteractiveTerminal';

const swatches = [
  { name: 'Cream', color: '#f7f7ef' },
  { name: 'Forest', color: '#186348' },
  { name: 'Ink', color: '#17231d' },
  { name: 'Mint', color: '#b5f6c9' },
  { name: 'Gold', color: '#7a5619' },
];

function luminance(hex: string) {
  const rgb = [1, 3, 5].map(start => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
}

export default function Lab() {
  const [ink, setInk] = useState('#186348');
  const [page, setPage] = useState('#f7f7ef');
  const [a, b] = [luminance(ink), luminance(page)];
  const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  const status = ratio >= 4.5 ? 'Meets AA for normal text' : ratio >= 3 ? 'Meets AA for large text only' : 'Below both AA text thresholds';
  const pick = (label: string, value: string, change: (color: string) => void) => (
    <label>{label}<select value={value} onChange={event => change(event.target.value)}>
      {swatches.map(({ name, color }) => <option key={color} value={color}>{name}</option>)}
    </select></label>
  );

  return (
    <section id="lab" className="section wrap" aria-labelledby="lab-title">
      <header className="engineering-heading"><div><p className="eyebrow">Frontend experiments</p><h2 className="section-title" id="lab-title">Engineering lab<span>.</span></h2></div></header>
      <div className="story-grid lab-grid">
        <div className="lab-instruments">
          <article className="contrast-lab">
            <h3>Contrast inspector</h3>
            <p>Test the portfolio’s colors against WCAG text contrast thresholds.</p>
            <div className="contrast-controls">{pick('Text', ink, setInk)}{pick('Background', page, setPage)}</div>
            <div className="contrast-preview" aria-hidden="true" style={{ color: ink, backgroundColor: page }}>Aa</div>
            <output aria-live="polite"><strong>{ratio.toFixed(2)}:1</strong> {status}</output>
          </article>
          <div className="lab-notes">
            <article><Mountain size={22} aria-hidden="true" /><div><h3>Terrain plot</h3><p>A Canvas mesh you can rotate by dragging or with the arrow keys. It redraws while the camera moves and stops when it settles.</p><a className="text-link" href="#workstation">Try the terrain <ArrowUpRight size={15} aria-hidden="true" /></a></div></article>
            <article><Terminal size={22} aria-hidden="true" /><div><h3>Portfolio terminal</h3><p>A React terminal with a fixed command list and keyboard history. Try <code>help</code> or <code>ls projects/</code>.</p><a className="text-link" href="#workstation">Open the terminal <ArrowUpRight size={15} aria-hidden="true" /></a></div></article>
          </div>
        </div>
        <div className="lab-workstation" id="workstation" tabIndex={-1}><InteractiveTerminal /></div>
      </div>
    </section>
  );
}

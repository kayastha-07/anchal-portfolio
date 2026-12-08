import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, ChevronRight, CircuitBoard } from 'lucide-react';
import { disciplines } from './disciplines';
import './engineering.css';

export default function Skills() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const current = disciplines[index];
  const Icon = current.icon;
  const stages = [current.endpoints[0], Icon, current.endpoints[1]];

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    let next = index;
    if (event.key === 'ArrowDown') next = (index + 1) % disciplines.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + disciplines.length) % disciplines.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = disciplines.length - 1;
    else return;
    event.preventDefault();
    setIndex(next);
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus();
  }

  return (
    <section id="skills" className="section wrap stack-section" aria-labelledby="stack-title">
      <header className="engineering-heading">
        <div><p className="eyebrow">Engineering toolkit</p><h2 id="stack-title" className="section-title">Technical stack<span>.</span></h2></div>
        <a className="text-link" href="#capabilities">See it in practice <ArrowDownRight size={15} /></a>
      </header>
      <div className="stack-console">
        <div className="stack-selector">
          <div className="stack-caption"><CircuitBoard size={16} /> Engineering disciplines</div>
          <div ref={tabs} className="stack-tabs" role="tablist" aria-label="Engineering disciplines" aria-orientation="vertical">
            {disciplines.map(({ name, icon: Mark }, i) => (
              <button key={name} type="button" role="tab" id={'discipline-' + i} aria-selected={index === i}
                aria-controls="discipline-panel" tabIndex={index === i ? 0 : -1} onClick={() => setIndex(i)} onKeyDown={navigate}>
                <Mark size={17} aria-hidden="true" /><span>{name}</span><ChevronRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          <select className="stack-select" aria-label="Engineering discipline" value={index} onChange={e => setIndex(Number(e.target.value))}>
            {disciplines.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </div>
        <div id="discipline-panel" role="tabpanel" aria-label={current.name} tabIndex={0} className="stack-panel">
          <div className="stack-detail" key={current.name}>
            <div className="discipline-name"><Icon size={25} strokeWidth={1.4} aria-hidden="true" /><h3>{current.name}</h3></div>
            <p className="stack-tools">{current.technologies}</p>
            <p className="stack-description">{current.description}</p>
            <figure className="stack-schematic">
              <figcaption>{current.implementation}</figcaption>
              <ol>{current.flow.map((step, i) => {
                const StageIcon = stages[i];
                return <li key={step}><i aria-hidden="true"><StageIcon size={17} /></i><span>{step}</span></li>;
              })}</ol>
            </figure>
            <div className="stack-sources">{current.links.map(link => <a className="text-link" key={link.href} href={link.href}>{link.label}<ArrowUpRight size={14} /></a>)}</div>
            {current.documented && <p className="stack-note">{current.documented}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

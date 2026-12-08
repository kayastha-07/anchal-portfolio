import { useId } from 'react';

// Two engraved faces for the scroll-driven medallion. The text comes from the award listings.
const rim = Array.from({ length: 288 }, (_, i) => {
  const angle = i * Math.PI / 144;
  const radius = 135 + 2.4 * Math.cos(48 * angle);
  return `${i === 0 ? 'M' : 'L'}${(150 + Math.cos(angle) * radius).toFixed(2)} ${(150 + Math.sin(angle) * radius).toFixed(2)}`;
}).join(' ') + ' Z';

const MedalFace = ({ reverse = false }: { reverse?: boolean }) => {
  const id = useId();
  const metal = reverse ? ['#f1dfab', '#c7a563', '#dfc992'] : ['#dcead5', '#94b79e', '#c8d7ae'];
  const ink = reverse ? '#614d2e' : '#284d3a';
  return (
    <svg viewBox="0 0 300 300" className={reverse ? 'medal-face medal-back' : 'medal-face'} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + 'metal'} x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor={metal[0]} /><stop offset=".43" stopColor={metal[2]} /><stop offset="1" stopColor={metal[1]} />
        </linearGradient>
        <path id={id + 'top'} d="M45 150a105 105 0 0 1 210 0" />
        <path id={id + 'bottom'} d="M41 151a109 109 0 0 0 218 0" />
        <pattern id={id + 'hatch'} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <line x1="0" y1="0" x2="0" y2="4" stroke={ink} strokeOpacity=".13" strokeWidth=".6" />
        </pattern>
      </defs>
      <path d={rim} fill={`url(#${id}metal)`} stroke={ink} strokeWidth="1.6" />
      <circle cx="150" cy="150" r="127" fill="none" stroke={ink} strokeWidth=".8" />
      <circle cx="150" cy="150" r="122" fill="none" stroke={ink} strokeOpacity=".6" strokeWidth="5" strokeDasharray=".85 3.2" />
      <circle cx="150" cy="150" r="88" fill={`url(#${id}hatch)`} stroke={ink} strokeWidth="1.3" />
      <circle cx="150" cy="150" r="81" fill="none" stroke={ink} strokeWidth=".65" />
      <g fill={ink} textAnchor="middle">
        <text fontFamily="var(--mono)" fontSize="11" letterSpacing="2">
          <textPath href={'#' + id + 'top'} startOffset="50%">{reverse ? 'SET INTERNAL HACKATHON' : 'TECH X INNOVATION'}</textPath>
        </text>
        <text fontFamily="var(--mono)" fontSize="9" letterSpacing="1.65">
          <textPath href={'#' + id + 'bottom'} startOffset="50%">SDGI GLOBAL UNIVERSITY</textPath>
        </text>
        <text x="150" y="118" fontFamily="var(--mono)" fontSize="10" letterSpacing="3">2026</text>
        <text x="148" y="177" fontFamily="Georgia, serif" fontSize="65" fontStyle="italic">1st</text>
        <text x="151" y="199" fontFamily="var(--mono)" fontSize="10" letterSpacing="3">PRIZE</text>
        <path d="m43 144 4 6-4 6-4-6z M257 144l4 6-4 6-4-6z" />
      </g>
    </svg>
  );
};

export default function AwardMedallion() {
  return (
    <div className="medal-mount" aria-hidden="true">
      <span className="medal-shadow" />
      <div className="medal-coin">
        <span className="medal-edge" /><span className="medal-edge" /><span className="medal-edge" />
        <MedalFace /><MedalFace reverse />
      </div>
    </div>
  );
}

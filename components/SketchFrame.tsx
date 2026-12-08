// Two printer's flowers open into registration corners as the image is explored.
export default function SketchFrame() {
  return <span className="sketch-frame" aria-hidden="true">
    {['top', 'bottom'].map(side => <svg className={'sketch-corner sketch-corner--' + side} key={side} viewBox="0 0 36 36" fill="none">
      <g className="corner-bracket"><path d="M3 29V3h26M8 18V8h10"/></g>
      <g className="corner-bloom" transform="translate(12 12)">
        {[0, 60, 120, 180, 240, 300].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M0 0Q-7 -6 -2 -10Q3 -12 3 -7Q3 -3 0 0Z"/>)}
        <circle r="2.3" fill="#d8a756"/>
      </g>
    </svg>)}
  </span>;
}

// Layout studies drawn against the proportions of the published project previews.
export default function ProjectSketch({ forecast }: { forecast: boolean }) {
  return <svg className="project-sketch" viewBox={forecast ? '0 0 480 218' : '0 0 430 254'} preserveAspectRatio="none"
    aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
    <g className="sketch-guides" strokeDasharray="2 4" strokeWidth=".6">
      <path d="M22 0v255M410 0v255M0 25h480M0 191h480"/>
    </g>
    {forecast ? <>
      <path d="M0 21Q212 19 480 21M24 10h42m248 -1h17m9 0h19m10 0h28M416 5l44 1v10l-44 -1z"/>
      <path d="M197 31h92l-1 8h-91zM169 143l137 -1m-148 8 152 1m-124 7 103 -.5M193 178l55 -1 1 15 -56 1zM266 185h18"/>
      <g className="sketch-letters" textAnchor="middle">
        <text x="240" y="72">Understand</text>
        <text x="240" y="99">your <tspan fontStyle="italic">mind</tspan></text>
        <text x="240" y="126">every day.</text>
      </g>
      <path d="M166 128q60 3 148 -1" opacity=".6"/>
    </> : <>
      <path d="M0 24q211 -1 430 0M40 11h74m132 0h15m13 -6 37 .5v11h-37zm54 5h16m20 0h20M42 61l.5 139 88 1 -1.5 -140zM144 63l243 -1 1 140 -243 1z"/>
      <g className="sketch-letters"><text x="143" y="43" fontSize="16">Core features</text>
        <text x="156" y="86" fontSize="12">Real Time Hand Gesture Recognition</text></g>
      <path d="M49 70l73 1v20l-74 -1zM57 80h54m-55 25h54m-54 22h51m-51 23h57m-57 22h46M156 100h202m-202 8 186 .5m-186 9 195 -.5m-194 18h77m-77 10h65m-65 11h83m-83 12h72m-72 12h39v13h-39z"/>
    </>}
  </svg>;
}

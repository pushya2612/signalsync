window.html = htm.bind(React.createElement);

window.useSimulation = (auto) => {
  const [s, setS] = React.useState(() => ({ ...Sim.create(), running: !!auto }));
  React.useEffect(() => {
    const id = setInterval(() => setS(v => Sim.tick(v, 0.05)), 50);
    return () => clearInterval(id);
  }, []);
  return [s, setS];
};

// Everything is drawn once for the North approach, then rotated for E, S, W.
window.Junction = ({ s }) => html`
  <svg className="junction" viewBox="0 0 400 400" role="img" aria-label="Four-way traffic junction">
    <rect width="400" height="400" fill="#0d2038"/>
    <path d="M160 0H240V400H160Z M0 160H400V240H0Z" fill="#273449"/>
    ${[0, 1, 2, 3].map(d => html`
      <g key=${d} transform=${`rotate(${d * 90} 200 200)`}>
        <line x1="200" y1="0" x2="200" y2="158" stroke="#ffc53d" strokeWidth="2" strokeDasharray="12 8"/>
        <rect x="201" y="161" width="39" height="4" fill="#fff"/>
        <rect x="201" y="40" width="39" height="14" fill=${s.amb && s.amb.d === d ? '#2f8cff' : '#2f8cff33'}/>
        ${s.emergency && s.dir === d && html`<rect className="lane-go" x="201" y="0" width="39" height="160"/>`}
        <rect x="245" y="100" width="20" height="52" rx="6" fill="#050b16"/>
        ${['red', 'yellow', 'green'].map((c, i) => html`
          <circle key=${c} cx="255" cy=${110 + i * 16} r="6" className=${`lamp ${c} ${Sim.light(s, d) === c ? 'on' : ''}`}/>`)}
      </g>`)}
    ${s.cars.map((c, i) => html`
      <g key=${c.amb ? 'amb' : i} transform=${`rotate(${c.d * 90} 200 200) translate(220 ${c.p})`}>
        <rect x="-10" y="-26" width="20" height="28" rx="5" fill=${c.amb ? '#fff' : ['#6aa9ff', '#a9b8d0', '#ffb45e', '#9d8cff'][i % 4]}/>
        ${c.amb ? html`<g><path d="M-2-18h4v5h5v4h-5v5h-4v-5h-5v-4h5z" fill="#e5203a"/>
          <rect className="siren" x="-8" y="-4" width="16" height="4"/></g>`
        : html`<rect x="-7" y="-9" width="14" height="6" rx="2" fill="#0d2038"/>`}
      </g>`)}
    ${['N', 'E', 'S', 'W'].map((t, i) => html`
      <text key=${t} x=${[140, 385, 260, 15][i]} y=${[20, 145, 390, 262][i]} fill="#fff" textAnchor="middle" fontWeight="700">${t}</text>`)}
  </svg>`;

window.Cards = ({ items }) => html`
  <div className="cards">${items.map(([icon, title, text]) => html`
    <article className="card" key=${title}><span className="icon">${icon}</span><h3>${title}</h3><p>${text}</p></article>`)}
  </div>`;

window.Flow = ({ steps, auto }) => {
  const [a, setA] = React.useState(0);
  const [play, setPlay] = React.useState(true);
  React.useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setA(v => (v + 1) % steps.length), 2000);
    return () => clearInterval(id);
  }, [play]);
  return html`
    <div>
      <ol className="flow">${steps.map(([t, x], i) => html`
        <li key=${t}><button className=${i === a ? 'active' : ''} onClick=${() => { setA(i); setPlay(false); }}>
          <b>${i + 1}. ${t}</b>${i === a && html`<span>${x}</span>`}</button></li>`)}
      </ol>
      <button className="btn ghost" onClick=${() => setPlay(!play)}>${play ? 'Pause animation' : 'Play animation'}</button>
    </div>`;
};

(() => {
const STEPS = [
  ['Ambulance approaches', 'The ambulance drives towards the traffic junction.'],
  ['Tag enters detection zone', 'The RFID tag on the ambulance comes within range of the reader.'],
  ['Reader identifies ambulance', 'The RFID reader reads the tag and identifies the ambulance.'],
  ['Controller processes', 'The controller receives the identification and finds the approach direction.'],
  ['Emergency priority', 'Other signals move safely through yellow to red.'],
  ['Green for 20 seconds', 'The ambulance direction receives a 20-second emergency green.'],
  ['Normal operation resumes', 'The signals return to their normal sequence.']
];
const INFO = [['Project', 'SignalSync'], ['Team Name', 'INITX'],
  ['Team Members', ['Pushya M - 26IT121', 'Mahanth S B - 26IT092', 'Abilash S - 26CS006',
    'Prathiesh S - 26CS280', 'Rohit R S - 26CS302', 'Prithiv S - 26CS281']],
  ['Project Category', 'Fusion Project'],
  ['Domain', 'Smart Transportation and Embedded Systems'], ['Core Technology', 'RFID-Based Ambulance Detection'],
  ['Traffic Configuration', 'Four-Way Junction'], ['Emergency Green Duration', '20 Seconds']];
const ARCH = [['🏷️', 'Ambulance RFID Tag', 'Carries the identity of the ambulance.'],
  ['📡', 'RFID Reader', 'Reads the tag in the detection zone and passes its ID on.'],
  ['🧠', 'Controller', 'Verifies the ID and selects the direction to prioritize.'],
  ['🚦', 'Traffic Signal Control', 'Switches the four signals in a safe sequence.'],
  ['🚑', 'Emergency Traffic Priority', 'The ambulance moves through on a 20-second green.']];

function Home() {
  const [s] = useSimulation(true);
  return html`
    <section className="hero">
      <div>
        <h1>Smart Traffic. Faster Emergencies.</h1>
        <p className="tag">Every Second Matters. Every Life Counts.</p>
        <p>SignalSync is an RFID-based smart ambulance detection and traffic management system that gives ambulances priority at four-way junctions.</p>
        <a className="btn" href="#about">Explore Project</a> <a className="btn red" href="#simulation">Try Live Simulation</a>
      </div>
      <${Junction} s=${s}/>
    </section>
    <${Cards} items=${[['📡', 'RFID detection', 'Identifies the ambulance by its tag.'], ['⏱️', '20-second green', 'Dedicated emergency signal time.'],
      ['🔀', 'Four directions', 'North, South, East and West.'], ['🔁', 'Auto restore', 'Normal sequence resumes afterwards.']]}/>`;
}

function About() {
  return html`
    <h1>About the project</h1>
    <h2>Abstract</h2>
    <p>SignalSync is an intelligent traffic management concept designed to prioritize ambulances at intersections using Radio Frequency Identification (RFID). When an ambulance approaches an RFID detection zone, its tag is read, the controller processes the detection and the corresponding direction receives an emergency green signal for 20 seconds. The signals then return to their normal sequence.</p>
    <h2>Problem statement</h2>
    <p>Ambulances need immediate access through busy roads. Conventional signals follow predefined timings and do not automatically recognize emergency vehicles, which can cause waiting at intersections and affect emergency transportation.</p>
    <h2>Proposed solution</h2>
    <p>RFID-based identification and traffic prioritization to support faster ambulance movement.</p>
    <h2>Objectives</h2>
    <ul>${['Develop an RFID-based ambulance identification system.', 'Detect emergency vehicles approaching intersections.',
      'Prioritize ambulance movement through intelligent signal control.', 'Implement a four-way signal arrangement.',
      'Provide a 20-second emergency green signal.', 'Restore normal operation after prioritization.',
      'Demonstrate an intelligent approach to emergency traffic management.'].map(x => html`<li key=${x}>${x}</li>`)}</ul>`;
}

function How() {
  return html`<h1>How it works</h1><p>Select a step, or watch the flow play.</p><${Flow} steps=${STEPS}/>`;
}

function Simulation() {
  const [s, setS] = useSimulation(false);
  const a = s.amb;
  const rfid = !a ? 'Waiting for ambulance' : a.detected ? `RFID detected: ${Sim.NAMES[a.d]}` : `Ambulance approaching from ${Sim.NAMES[a.d]}`;
  const mode = s.emergency ? 'Emergency priority' : a && a.served ? 'Restoring normal operation' : a && a.detected ? 'Preparing safe switch' : 'Normal operation';
  return html`
    <h1>Live traffic simulation</h1>
    <div className="sim">
      <${Junction} s=${s}/>
      <div className="panel card">
        <div className=${`count ${s.emergency ? 'go' : ''}`} aria-label="Seconds left">${Math.ceil(Math.max(0, s.left))}s</div>
        <p aria-live="polite"><b>${mode}</b><br/>${rfid}</p>
        <ul className="status">${Sim.NAMES.map((n, d) => html`
          <li key=${n}>${['↓', '←', '↑', '→'][d]} ${n}<span className=${`pill ${Sim.light(s, d)}`}>${Sim.light(s, d)}</span></li>`)}</ul>
        <p>Send an ambulance from</p>
        <div className="row">${Sim.NAMES.map((n, d) => html`
          <button key=${n} className="btn red" disabled=${!!a || (s.started && !s.running)} onClick=${() => setS(v => Sim.dispatch(v, d))}>${n}</button>`)}</div>
        <div className="row">
          <button className="btn" disabled=${s.started} onClick=${() => setS(v => ({ ...v, started: true, running: true }))}>Start</button>
          <button className="btn ghost" disabled=${!s.running} onClick=${() => setS(v => ({ ...v, running: false }))}>Pause</button>
          <button className="btn ghost" disabled=${!s.started || s.running} onClick=${() => setS(v => ({ ...v, running: true }))}>Resume</button>
          <button className="btn ghost" onClick=${() => setS(Sim.create())}>Reset</button>
        </div>
      </div>
    </div>`;
}

function Architecture() {
  return html`
    <h1>System architecture</h1><p>This is the proposed system architecture. Data flows from the tag to the signals.</p>
    <ol className="arch">${ARCH.map(([i, t, x]) => html`<li className="card" key=${t}><span className="icon">${i}</span><h3>${t}</h3><p>${x}</p></li>`)}</ol>`;
}

const Tech = () => html`<h1>Technologies used</h1><${Cards} items=${[
  ['📶', 'RFID', 'Identifies objects wirelessly using radio waves.'], ['🏷️', 'RFID Tags', 'Store an identifier that marks the ambulance.'],
  ['📡', 'RFID Readers', 'Detect tags within range and read their IDs.'], ['🧠', 'Microcontroller Control', 'Processes detections and drives the signal logic.'],
  ['🚦', 'Traffic Signal Systems', 'Red, yellow and green lights for each road.'], ['⚙️', 'Embedded Systems', 'Combine hardware and software for a dedicated task.'],
  ['🌆', 'Intelligent Transportation', 'Uses sensing and control to manage traffic.']]}/>`;

const Benefits = () => html`
  <h1>Advantages and applications</h1><h2>Advantages</h2>
  <${Cards} items=${[['🚑', 'Faster movement', 'Supports quicker ambulance passage.'], ['⌛', 'Less waiting', 'Reduces unnecessary delay at intersections.'],
    ['🎯', 'Intelligent priority', 'Recognizes and prioritizes emergency vehicles.'], ['🚦', 'Automated coordination', 'Signals respond without manual switching.']]}/>
  <h2>Applications</h2>
  <${Cards} items=${[['🏥', 'Hospitals', 'Smoother access on routes near hospitals.'], ['🆘', 'Emergency transport', 'Better emergency response coordination.'],
    ['🏙️', 'Urban traffic and smart cities', 'Potential integration with smart city infrastructure.']]}/>`;

const Info = () => html`<h1>Project information</h1>
  <table><tbody>${INFO.map(([k, v]) => html`<tr key=${k}><th scope="row">${k}</th><td>${Array.isArray(v)
    ? v.map(name => html`<div key=${name}>${name}</div>`)
    : v}</td></tr>`)}</tbody></table>`;

window.PAGES = {
  home: ['Home', Home], about: ['About', About], how: ['How It Works', How], simulation: ['Live Simulation', Simulation],
  architecture: ['Architecture', Architecture], technologies: ['Technologies', Tech], benefits: ['Benefits', Benefits], info: ['Project Info', Info]
};
})();

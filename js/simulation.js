// Traffic logic only (no UI). One direction at a time can be green or yellow,
// so conflicting greens are impossible.
window.Sim = (() => {
  const NAMES = ['North', 'East', 'South', 'West'];
  const TIME = { green: 8, yellow: 3, allred: 2, emergency: 20 };
  const STOP = 150, ZONE = 40;

  const create = () => ({
    running: false, started: false, dir: 0, next: 1, color: 'green', left: TIME.green,
    emergency: false, amb: null,
    cars: NAMES.flatMap((_, d) => [{ d, p: 20 + d * 12 }, { d, p: 100 + d * 10 }])
  });

  // Moves vehicles; they stop at the line on red or yellow and never overlap.
  function move(cars, s, dt) {
    const out = [];
    [0, 1, 2, 3].forEach(d => {
      let ahead = Infinity;
      cars.filter(c => c.d === d).sort((a, b) => b.p - a.p).forEach(c => {
        let p = c.p + 60 * dt;
        if (!(s.dir === d && s.color === 'green') && c.p <= STOP) p = Math.min(p, STOP);
        p = Math.max(c.p, Math.min(p, ahead - 32));
        ahead = p;
        out.push({ ...c, p });
      });
    });
    // Ordinary cars loop back once the entry is clear.
    return out.flatMap(c => {
      if (c.p <= 420) return [c];
      if (c.amb) return [];
      return out.some(o => o !== c && o.d === c.d && o.p < 30) ? [c] : [{ ...c, p: -20 }];
    });
  }

  function tick(s, dt) {
    if (!s.running) return s;
    const n = { ...s, left: s.left - dt };
    const amb = s.amb && { ...s.amb };
    n.amb = amb;
    const waiting = amb && amb.detected && !amb.served && !n.emergency;
    const serve = () => { n.dir = amb.d; n.color = 'green'; n.left = TIME.emergency; n.emergency = true; };

    if (waiting && n.color === 'green') {
      if (n.dir === amb.d) serve();
      else { n.color = 'yellow'; n.left = TIME.yellow; }
    } else if (n.left <= 0) {
      if (n.color === 'green') {
        if (n.emergency) { n.emergency = false; amb.served = true; n.next = (n.dir + 1) % 4; }
        n.color = 'yellow'; n.left = TIME.yellow;
      } else if (n.color === 'yellow') {
        n.color = 'allred'; n.left = TIME.allred;
      } else if (waiting) serve();
      else {
        n.dir = n.next; n.next = (n.dir + 1) % 4; n.color = 'green'; n.left = TIME.green;
      }
    }
    n.cars = move(s.cars, n, dt);
    const vehicle = n.cars.find(c => c.amb);
    if (amb && vehicle && vehicle.p >= ZONE) amb.detected = true;
    // Ambulance request ends after it has been served and has left the junction.
    if (amb && amb.served && !vehicle) n.amb = null;
    return n;
  }

  function dispatch(s, d) {
    if (s.amb) return s;
    return {
      ...s, running: true, started: true,
      amb: { d, detected: false, served: false },
      cars: [...s.cars.filter(c => !(c.d === d && c.p < 40)), { d, p: 0, amb: true }]
    };
  }

  const light = (s, d) => (s.dir === d && s.color !== 'allred' ? s.color : 'red');

  return { NAMES, create, tick, dispatch, light };
})();

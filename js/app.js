// Hash routing works on GitHub Pages, Vercel and Netlify without server settings.
function App() {
  const read = () => (PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home');
  const [page, setPage] = React.useState(read);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const change = () => { setPage(read()); setOpen(false); window.scrollTo(0, 0); };
    addEventListener('hashchange', change);
    return () => removeEventListener('hashchange', change);
  }, []);
  const [title, Page] = PAGES[page];
  React.useEffect(() => { document.title = `${title} | SignalSync`; }, [title]);
  return html`
    <header>
      <a className="logo" href="#home">🚦 SignalSync</a>
      <button className="menu" aria-expanded=${open} onClick=${() => setOpen(!open)}>Menu</button>
      <nav className=${open ? 'open' : ''}>${Object.entries(PAGES).map(([k, [t]]) => html`
        <a key=${k} href=${'#' + k} aria-current=${k === page ? 'page' : undefined}>${t}</a>`)}</nav>
    </header>
    <main key=${page}><${Page}/></main>
    <footer><b>SignalSync</b><p>Every Second Matters. Every Life Counts.</p><p>Fusion Project by Pushya M.</p></footer>`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);

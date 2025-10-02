export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="page">
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">HEADER</div>
      </header>

      {/* NAV BAR (very slim) */}
      <div className="menu">
        <nav className="menu-inner">
          <button className="nav-btn">Home</button>
          <button className="nav-btn">Volumes</button>
          <button className="nav-btn">Events</button>
          <button className="nav-btn">Partners</button>
          <button className="nav-btn">Team</button>
        </nav>
      </div>

      {/* CONTENT: MAIN + AD RAIL (right) */}
      <div className="content">
        <div className="content-grid">
          {/* ONLY THIS WILL SWAP LATER */}
          <main id="main" className="panel main" aria-label="Main content">
            <h1 className="text-xl font-semibold mb-2">MAIN</h1>
            <p className="text-sm">
              This area will be the only thing that changes when we add routing.
            </p>
          </main>

          {/* AD RAIL (slightly different tint so it’s not too light) */}
          <aside className="panel panel--rail">
            <h2 className="text-base font-medium mb-1">AD RAIL</h2>
            <p className="text-sm">Reserved for promos and partners.</p>
          </aside>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">FOOTER • © {year}</div>
      </footer>
    </div>
  );
}

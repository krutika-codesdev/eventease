function Navbar({
  activeView = 'events',
  onHome = () => {},
  onMyRegistrations = () => {},
  registrationCount = 0,
}) {
  return (
    <header className="app-navbar">
      <div className="navbar-inner">
        <button
          className="navbar-brand"
          type="button"
          onClick={() => onHome()}
          aria-label="EventEase home"
        >
          <span className="navbar-brand-mark" aria-hidden="true">
            E
          </span>
          <span>EventEase</span>
        </button>

        <nav className="navbar-links" aria-label="Main navigation">
          <button
            className={`navbar-link${activeView === 'events' ? ' is-active' : ''}`}
            type="button"
            onClick={() => onHome()}
            aria-current={activeView === 'events' ? 'page' : undefined}
          >
            Browse Events
          </button>
          <button
            className={`navbar-link${activeView === 'registrations' ? ' is-active' : ''}`}
            type="button"
            onClick={() => onMyRegistrations()}
            aria-current={activeView === 'registrations' ? 'page' : undefined}
          >
            <span>My Registrations</span>
            {registrationCount > 0 && (
              <span className="navbar-badge">{registrationCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

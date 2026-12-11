function Navbar({
  activeTab = 'events',
  onTabChange = () => {},
  registrationCount = 0,
}) {
  return (
    <header className="app-navbar">
      <div className="navbar-inner">
        <button
          className="navbar-brand"
          type="button"
          onClick={() => onTabChange('events')}
          aria-label="EventEase home"
        >
          <span className="navbar-brand-mark" aria-hidden="true">
            E
          </span>
          <span>EventEase</span>
        </button>

        <nav className="navbar-links" aria-label="Main navigation">
          <button
            className={`navbar-link${activeTab === 'events' ? ' is-active' : ''}`}
            type="button"
            onClick={() => onTabChange('events')}
            aria-current={activeTab === 'events' ? 'page' : undefined}
          >
            Browse Events
          </button>
          <button
            className={`navbar-link${activeTab === 'registrations' ? ' is-active' : ''}`}
            type="button"
            onClick={() => onTabChange('registrations')}
            aria-current={activeTab === 'registrations' ? 'page' : undefined}
          >
            <span>My Registrations</span>
            <span className="navbar-badge">{registrationCount}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

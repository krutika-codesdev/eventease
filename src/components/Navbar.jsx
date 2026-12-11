function Navbar({
  onMyRegistrations = () => {},
  onHome = () => {},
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
            className="navbar-link"
            type="button"
            onClick={() => onMyRegistrations()}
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

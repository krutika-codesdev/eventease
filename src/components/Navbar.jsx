import { useEffect, useState } from 'react'

function Navbar({
  activeView = 'events',
  onHome = () => {},
  onMyRegistrations = () => {},
  registrationCount = 0,
}) {
  const [isDarkTheme, setIsDarkTheme] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkTheme ? 'dark' : 'light'
  }, [isDarkTheme])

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

        <div className="navbar-actions">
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
          <button
            className={`theme-toggle${isDarkTheme ? ' is-dark' : ''}`}
            type="button"
            onClick={() => setIsDarkTheme((currentTheme) => !currentTheme)}
            aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} theme`}
            aria-pressed={isDarkTheme}
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              {isDarkTheme ? '☼' : '☾'}
            </span>
            <span className="theme-toggle-label">
              {isDarkTheme ? 'Light mode' : 'Dark mode'}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar

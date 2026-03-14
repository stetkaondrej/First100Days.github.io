export default function Navbar({ sections, active, onNav, startDate, saveStatus, user, onSignOut }) {
  const days    = getDayCount(startDate)
  const clamped = Math.max(0, Math.min(100, days))

  const statusLabel = saveStatus === 'saving' ? '⏳ Ukládám...'
    : saveStatus === 'saved' ? '✅ Uloženo' : ''

  const statusClass = saveStatus === 'saving' ? 'save-indicator saving'
    : saveStatus === 'saved' ? 'save-indicator saved' : 'save-indicator'

  return (
    <nav className="navbar">
      <span className="navbar-logo">🚀 100 dní</span>
      {sections.map(s => (
        <button
          key={s.id}
          className={`nav-btn${active === s.id ? ' active' : ''}`}
          onClick={() => onNav(s.id)}
        >
          {s.label}
        </button>
      ))}
      <div className="navbar-right">
        <span className={statusClass}>{statusLabel}</span>
        <span className="days-badge">Den {clamped} / 100</span>
        {user && (
          <div className="user-menu">
            {user.photoURL
              ? <img src={user.photoURL} alt={user.displayName} className="user-avatar" referrerPolicy="no-referrer" />
              : <div className="user-avatar user-avatar-fallback">{(user.displayName || user.email || '?')[0].toUpperCase()}</div>
            }
            <div className="user-dropdown">
              <div className="user-dropdown-name">{user.displayName || user.email}</div>
              <div className="user-dropdown-email">{user.email}</div>
              <button className="signout-btn" onClick={onSignOut}>Odhlásit se</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function getDayCount(startDate) {
  const now   = new Date(); now.setHours(0,0,0,0)
  const start = new Date(startDate); start.setHours(0,0,0,0)
  return Math.floor((now - start) / 86_400_000)
}

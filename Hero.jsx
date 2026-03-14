import { useState } from 'react'

function getDayCount(startDate) {
  const now   = new Date(); now.setHours(0,0,0,0)
  const start = new Date(startDate); start.setHours(0,0,0,0)
  return Math.floor((now - start) / 86_400_000)
}

function ProgressRing({ days, total = 100 }) {
  const pct    = Math.min(1, Math.max(0, days / total))
  const r      = 46
  const circ   = 2 * Math.PI * r
  const offset = circ * (1 - pct)

  return (
    <div className="ring-wrap">
      <svg
        className="ring-svg"
        width="110" height="110" viewBox="0 0 110 110"
        style={{ transform: 'rotate(-90deg)' }}
      >
        <circle cx="55" cy="55" r={r} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="8" />
        <circle
          cx="55" cy="55" r={r} fill="none"
          stroke="#fff" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s' }}
        />
        <text
          x="55" y="52" fill="#fff" fontSize="20" fontWeight="800"
          textAnchor="middle" dominantBaseline="central"
          style={{ transform: 'rotate(90deg) translateY(-100px)' }}
        >
          {Math.round(pct * 100)}%
        </text>
        <text
          x="55" y="70" fill="rgba(255,255,255,.65)" fontSize="9"
          textAnchor="middle"
          style={{ transform: 'rotate(90deg) translateY(-100px)' }}
        >
          z 100 dní
        </text>
      </svg>
    </div>
  )
}

export default function Hero({ profile, update }) {
  const [editing, setEditing] = useState(false)
  const days    = getDayCount(profile.startDate)
  const clamped = Math.max(0, Math.min(100, days))

  const patch = (field, value) =>
    update(prev => ({ ...prev, profile: { ...prev.profile, [field]: value } }))

  const fmt = (d) => {
    const dt = new Date(d)
    return dt.toLocaleDateString('cs-CZ', { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  return (
    <div className="hero">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">Prvních 100 dní</div>
          <h1>
            {editing ? (
              <input
                className="hero-input-overlay"
                style={{ fontSize: '1.9rem', fontWeight: 800 }}
                value={profile.name}
                onChange={e => patch('name', e.target.value)}
              />
            ) : profile.name}
          </h1>
          <div className="hero-subtitle">
            {editing ? (
              <>
                <input
                  className="hero-input-overlay"
                  style={{ fontSize: '1rem', opacity: .85, marginBottom: 4 }}
                  value={profile.position}
                  onChange={e => patch('position', e.target.value)}
                  placeholder="Pozice"
                />
                <input
                  className="hero-input-overlay"
                  style={{ fontSize: '.95rem', opacity: .75 }}
                  value={profile.company}
                  onChange={e => patch('company', e.target.value)}
                  placeholder="Firma"
                />
              </>
            ) : `${profile.position} · ${profile.company}`}
          </div>
          <div className="hero-meta">
            <span className="hero-chip">
              📅 Nástup: {editing
                ? <input
                    className="hero-input-overlay"
                    type="date"
                    style={{ fontSize: '.8rem', width: 120 }}
                    value={profile.startDate}
                    onChange={e => patch('startDate', e.target.value)}
                  />
                : fmt(profile.startDate)}
            </span>
            <span className="hero-chip">
              👤 {editing
                ? <input
                    className="hero-input-overlay"
                    style={{ fontSize: '.8rem', width: 160 }}
                    value={profile.boss1}
                    onChange={e => patch('boss1', e.target.value)}
                  />
                : profile.boss1}
            </span>
            <span className="hero-chip">
              👤 {editing
                ? <input
                    className="hero-input-overlay"
                    style={{ fontSize: '.8rem', width: 160 }}
                    value={profile.boss2}
                    onChange={e => patch('boss2', e.target.value)}
                  />
                : profile.boss2}
            </span>
            <span className="hero-chip">
              👥 Tým: {editing
                ? <input
                    className="hero-input-overlay"
                    style={{ fontSize: '.8rem', width: 30 }}
                    value={profile.teamSize}
                    onChange={e => patch('teamSize', e.target.value)}
                  />
                : profile.teamSize} lidí
            </span>
            <span className="hero-chip">Den {clamped} z 100</span>
            <button
              onClick={() => setEditing(e => !e)}
              style={{
                background: 'rgba(255,255,255,.2)', border: '1px solid rgba(255,255,255,.3)',
                borderRadius: 20, padding: '4px 14px', color: '#fff',
                cursor: 'pointer', fontSize: '.8rem', fontFamily: 'inherit'
              }}
            >
              {editing ? '✓ Hotovo' : '✏️ Upravit'}
            </button>
          </div>
        </div>
        <ProgressRing days={clamped} />
      </div>
    </div>
  )
}

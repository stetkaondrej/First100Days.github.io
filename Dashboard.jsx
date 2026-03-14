import { useState } from 'react'
import Checklist from '../components/Checklist'

const mkId = () => Math.random().toString(36).slice(2, 9)

function getDayCount(startDate) {
  const now   = new Date(); now.setHours(0,0,0,0)
  const start = new Date(startDate); start.setHours(0,0,0,0)
  return Math.floor((now - start) / 86_400_000)
}

// ── Calendar ───────────────────────────────────────────────────────────
function DayCalendar({ startDate }) {
  const today = new Date(); today.setHours(0,0,0,0)
  const days  = Array.from({ length: 100 }, (_, i) => {
    const d = new Date(startDate)
    d.setDate(d.getDate() + i)
    d.setHours(0,0,0,0)
    return d
  })
  return (
    <div>
      <div className="cal-grid">
        {days.map((d, i) => {
          const isToday = d.getTime() === today.getTime()
          const isPast  = d < today
          return (
            <div
              key={i}
              className={`cal-day${isToday ? ' today' : isPast ? ' past' : ''}`}
              title={d.toLocaleDateString('cs-CZ')}
            >
              <span className="cal-num">{i + 1}</span>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 10, fontSize: '.78rem', color: 'var(--gray-400)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <span><span style={{ display:'inline-block',width:12,height:12,borderRadius:3,background:'var(--primary)',verticalAlign:'middle',marginRight:4 }}/>Dnes</span>
        <span><span style={{ display:'inline-block',width:12,height:12,borderRadius:3,background:'var(--primary-light)',verticalAlign:'middle',marginRight:4 }}/>Uplynulé</span>
        <span><span style={{ display:'inline-block',width:12,height:12,borderRadius:3,background:'var(--gray-100)',border:'1px solid var(--gray-200)',verticalAlign:'middle',marginRight:4 }}/>Zbývající</span>
      </div>
    </div>
  )
}

// ── KPI card ────────────────────────────────────────────────────────────
function KpiCard({ kpi, onChange, onDelete }) {
  const pct = Math.min(100, Math.round(((kpi.value || 0) / (kpi.max || 1)) * 100))
  return (
    <div className="kpi-card">
      <div className="kpi-card-header">
        <input
          className="kpi-label-input"
          value={kpi.label}
          onChange={e => onChange({ ...kpi, label: e.target.value })}
        />
        <input
          type="color"
          className="kpi-color-input"
          value={kpi.color}
          onChange={e => onChange({ ...kpi, color: e.target.value })}
          title="Barva"
        />
        <button className="kpi-del" onClick={onDelete}>×</button>
      </div>
      <div className="kpi-value-row">
        <input
          type="number" min="0" className="kpi-val-input"
          value={kpi.value}
          onChange={e => onChange({ ...kpi, value: Number(e.target.value) })}
        />
        <span style={{ color: 'var(--gray-400)', fontSize: '.85rem' }}>/</span>
        <input
          type="number" min="1" className="kpi-max-input"
          value={kpi.max}
          onChange={e => onChange({ ...kpi, max: Number(e.target.value) })}
        />
      </div>
      <div className="progress-bar-wrap">
        <div className="progress-bar-fill" style={{ width: pct + '%', background: kpi.color }} />
      </div>
      <div className="kpi-pct">{pct}%</div>
    </div>
  )
}

// ── Flags ───────────────────────────────────────────────────────────────
function FlagsCard({ flags, onChange }) {
  const [inputVal, setInputVal] = useState('')

  const add = () => {
    if (!inputVal.trim()) return
    onChange([...flags, { id: mkId(), text: inputVal.trim() }])
    setInputVal('')
  }
  const remove = (id) => onChange(flags.filter(f => f.id !== id))
  const update = (id, text) => onChange(flags.map(f => f.id === id ? { ...f, text } : f))

  return (
    <div className="card" style={{ marginBottom: 0 }}>
      <div className="card-title">
        <span className="card-icon" style={{ background: 'var(--red-light)' }}>🚩</span>
        Red Flags & Rizika
      </div>
      <div className="flag-list">
        {flags.map(f => (
          <div key={f.id} className="flag-item">
            <span style={{ fontSize: '1rem', flexShrink: 0 }}>⚠️</span>
            <input
              className="flag-text"
              value={f.text}
              onChange={e => update(f.id, e.target.value)}
            />
            <button className="item-del" onClick={() => remove(f.id)}>×</button>
          </div>
        ))}
      </div>
      <div className="add-item-row">
        <input
          className="add-item-input"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder="Přidat riziko..."
        />
        <button className="add-item-btn" onClick={add}>+</button>
      </div>
    </div>
  )
}

// ── Main ────────────────────────────────────────────────────────────────
export default function Dashboard({ data, update }) {
  const days = getDayCount(data.profile.startDate)
  const done = data.checklists['m1-check']?.filter(i => i.done).length || 0
  const total = data.checklists['m1-check']?.length || 0

  const updateKpi = (id, kpi) =>
    update(prev => ({ ...prev, kpis: prev.kpis.map(k => k.id === id ? kpi : k) }))

  const deleteKpi = (id) =>
    update(prev => ({ ...prev, kpis: prev.kpis.filter(k => k.id !== id) }))

  const addKpi = () =>
    update(prev => ({
      ...prev,
      kpis: [...prev.kpis, { id: mkId(), label: 'Nový KPI', value: 0, max: 10, color: '#1a56db' }],
    }))

  const updateFlags = (flags) => update(prev => ({ ...prev, flags }))

  const updateQw = (items) =>
    update(prev => ({
      ...prev,
      checklists: { ...prev.checklists, 'qw-full': items },
    }))

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Dashboard</div>
          <div className="section-subtitle">Přehled tvého postupu – Den {Math.max(0, Math.min(100, days))}</div>
        </div>
      </div>

      {/* Calendar */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--primary-light)' }}>📆</span>
          Kalendář prvních 100 dní
        </div>
        <DayCalendar startDate={data.profile.startDate} />
      </div>

      {/* KPIs */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--green-light)' }}>🎯</span>
          Klíčové KPIs & milníky
        </div>
        <div className="kpi-grid">
          {data.kpis.map(kpi => (
            <KpiCard
              key={kpi.id}
              kpi={kpi}
              onChange={k => updateKpi(kpi.id, k)}
              onDelete={() => deleteKpi(kpi.id)}
            />
          ))}
        </div>
        <button className="add-row-btn" onClick={addKpi}>+ Přidat KPI</button>
      </div>

      {/* Summary row */}
      <div className="two-col">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title">
            <span className="card-icon" style={{ background: 'var(--yellow-light)' }}>⚡</span>
            Quick Wins – Status
          </div>
          <div style={{ marginBottom: 12, fontSize: '.85rem', color: 'var(--gray-500)' }}>
            Splněno: <strong>{data.checklists['qw-full']?.filter(i=>i.done).length || 0}</strong> / {data.checklists['qw-full']?.length || 0}
          </div>
          <Checklist
            items={data.checklists['qw-full'] || []}
            onUpdate={updateQw}
            placeholder="Přidat quick win..."
          />
        </div>
        <FlagsCard flags={data.flags} onChange={updateFlags} />
      </div>

      {/* M1 progress summary */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--purple-light)' }}>📊</span>
          Pokrok – Checklist Měsíc 1
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div className="progress-bar-wrap" style={{ height: 12 }}>
              <div
                className="progress-bar-fill"
                style={{ width: total ? (done/total*100)+'%' : '0%', background: 'var(--primary)', height: 12 }}
              />
            </div>
          </div>
          <span style={{ fontSize: '.9rem', fontWeight: 700, color: 'var(--primary)', minWidth: 60 }}>
            {done} / {total}
          </span>
        </div>
        <div style={{ fontSize: '.82rem', color: 'var(--gray-400)', marginTop: 6 }}>
          Přejdi na záložku <strong>Cíle</strong> pro zobrazení celého checklistu
        </div>
      </div>
    </div>
  )
}

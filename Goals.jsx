import { useState } from 'react'
import Checklist from '../components/Checklist'

const PHASES = [
  { id: 'm3', label: '🟢 3 měsíce', title: 'Prvních 3 měsíce – Co dodat?' },
  { id: 'm6', label: '🔵 6 měsíců', title: '6 měsíců – Co dosáhnout?' },
  { id: 'y1', label: '🟡 1 rok',    title: '1 rok – Kde mám být?' },
  { id: 'y3', label: '🔴 3 roky',   title: '3 roky – Kam posunout business?' },
]

export default function Goals({ data, update }) {
  const [phase, setPhase] = useState('m3')
  const { goals, checklists } = data

  const setGoal = (key, val) =>
    update(prev => ({ ...prev, goals: { ...prev.goals, [key]: val } }))

  const setChecklist = (key, items) =>
    update(prev => ({ ...prev, checklists: { ...prev.checklists, [key]: items } }))

  const active = PHASES.find(p => p.id === phase)

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Cíle & Očekávání</div>
          <div className="section-subtitle">Co firma očekává v jednotlivých horizontech</div>
        </div>
      </div>

      <div className="phase-tabs">
        {PHASES.map(p => (
          <button
            key={p.id}
            className={`phase-tab${phase === p.id ? ' active' : ''}`}
            onClick={() => setPhase(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--primary-light)' }}>🎯</span>
          {active.title}
        </div>
        <div className="field-label">Klíčové výsledky & KPIs</div>
        <textarea
          className="field-textarea"
          rows={6}
          value={goals[phase] || ''}
          onChange={e => setGoal(phase, e.target.value)}
          placeholder={`Definuj cíle pro ${active.label}...`}
        />
      </div>

      {phase === 'm3' && (
        <div className="card">
          <div className="card-title">
            <span className="card-icon" style={{ background: 'var(--green-light)' }}>✅</span>
            Checklist – Měsíc 1
          </div>
          <div className="info-banner">
            💡 BUDU NASÁVAT, NEBUDU RADIT A ROZHODOVAT – udržím si nadhled!
          </div>
          <Checklist
            items={checklists['m1-check'] || []}
            onUpdate={items => setChecklist('m1-check', items)}
            placeholder="Přidat úkol pro 1. měsíc..."
          />
        </div>
      )}
    </div>
  )
}

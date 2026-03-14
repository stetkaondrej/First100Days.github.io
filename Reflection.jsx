import Checklist from '../components/Checklist'

const BLOCKS = [
  { key: 'ref-nochci',  cls: 'red',    icon: '🚫', title: 'Co nechci opakovat',       placeholder: 'Přidat...' },
  { key: 'ref-jinak',   cls: 'green',  icon: '✅', title: 'Co chci dělat jinak',       placeholder: 'Přidat...' },
  { key: 'ref-hranice', cls: 'yellow', icon: '🚧', title: 'Moje osobní hranice',       placeholder: 'Přidat...' },
  { key: 'ref-uspech',  cls: 'purple', icon: '🏆', title: 'Jak si budu měřit úspěch', placeholder: 'Přidat...' },
]

export default function Reflection({ data, update }) {
  const { checklists, diary } = data

  const setList = (key, items) =>
    update(prev => ({ ...prev, checklists: { ...prev.checklists, [key]: items } }))

  const setDiary = (val) => update(prev => ({ ...prev, diary: val }))

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Osobní Reflexe</div>
          <div className="section-subtitle">Co si nesu z minulé role a co chci dělat jinak</div>
        </div>
      </div>

      <div className="reflection-grid">
        {BLOCKS.map(b => (
          <div key={b.key} className={`ref-block ${b.cls}`}>
            <h3>{b.icon} {b.title}</h3>
            <Checklist
              items={checklists[b.key] || []}
              onUpdate={items => setList(b.key, items)}
              placeholder={b.placeholder}
            />
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--primary-light)' }}>📝</span>
          Volné poznámky & Deník
        </div>
        <textarea
          className="field-textarea"
          rows={10}
          value={diary || ''}
          onChange={e => setDiary(e.target.value)}
          placeholder="Zapiš si myšlenky, postřehy, co tě překvapilo, co se daří, co ne..."
        />
      </div>
    </div>
  )
}

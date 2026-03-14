import Checklist from '../components/Checklist'

const LISTS = [
  {
    key: 'learn-business',
    icon: '📊',
    bg: '#dbeafe',
    title: 'O Businessu',
    placeholder: 'Přidat téma o businessu...',
  },
  {
    key: 'learn-culture',
    icon: '🏢',
    bg: '#fce7f3',
    title: 'O Kultuře',
    placeholder: 'Přidat téma o kultuře...',
  },
  {
    key: 'learn-people',
    icon: '👥',
    bg: 'var(--green-light)',
    title: 'O Lidech – témata pro 1:1',
    placeholder: 'Přidat téma pro 1:1...',
  },
  {
    key: 'learn-questions',
    icon: '❓',
    bg: 'var(--yellow-light)',
    title: 'Otázky pro všechny',
    placeholder: 'Přidat otázku...',
  },
]

export default function Learning({ data, update }) {
  const { checklists } = data

  const setList = (key, items) =>
    update(prev => ({ ...prev, checklists: { ...prev.checklists, [key]: items } }))

  const totalDone  = LISTS.reduce((acc, l) => acc + (checklists[l.key]?.filter(i => i.done).length || 0), 0)
  const totalItems = LISTS.reduce((acc, l) => acc + (checklists[l.key]?.length || 0), 0)

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Learning Agenda</div>
          <div className="section-subtitle">
            Co se musím naučit v prvních 90 dnech – {totalDone} / {totalItems} témat prostudováno
          </div>
        </div>
      </div>

      <div className="two-col">
        {LISTS.slice(0, 2).map(l => (
          <div key={l.key} className="card" style={{ marginBottom: 0 }}>
            <div className="card-title">
              <span className="card-icon" style={{ background: l.bg }}>{l.icon}</span>
              {l.title}
            </div>
            <Checklist
              items={checklists[l.key] || []}
              onUpdate={items => setList(l.key, items)}
              placeholder={l.placeholder}
            />
          </div>
        ))}
      </div>

      <div style={{ height: 20 }} />

      {LISTS.slice(2).map(l => (
        <div key={l.key} className="card">
          <div className="card-title">
            <span className="card-icon" style={{ background: l.bg }}>{l.icon}</span>
            {l.title}
          </div>
          <Checklist
            items={checklists[l.key] || []}
            onUpdate={items => setList(l.key, items)}
            placeholder={l.placeholder}
          />
        </div>
      ))}
    </div>
  )
}

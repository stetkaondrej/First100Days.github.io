import Checklist from '../components/Checklist'

export default function Actions({ data, update }) {
  const { checklists } = data

  const setList = (key, items) =>
    update(prev => ({ ...prev, checklists: { ...prev.checklists, [key]: items } }))

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Akční Plán</div>
          <div className="section-subtitle">Quick Wins vs. Long-term &amp; konkrétní kroky</div>
        </div>
      </div>

      {/* Quick wins & Long-term */}
      <div className="two-col">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title">
            <span className="card-icon" style={{ background: 'var(--yellow-light)' }}>⚡</span>
            Quick Wins (30–60 dní)
          </div>
          <p style={{ fontSize: '.85rem', color: 'var(--gray-500)', marginBottom: 14 }}>
            Co mohu dodat rychle, aby lidé viděli, že „umím"?
          </p>
          <Checklist
            items={checklists['qw-full'] || []}
            onUpdate={items => setList('qw-full', items)}
            placeholder="Přidat quick win..."
          />
        </div>

        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-title">
            <span className="card-icon" style={{ background: 'var(--purple-light)' }}>🎯</span>
            Long-term Bets (6–12 měsíců)
          </div>
          <p style={{ fontSize: '.85rem', color: 'var(--gray-500)', marginBottom: 14 }}>
            Co potřebuje čas, ale bude mít zásadní dopad?
          </p>
          <Checklist
            items={checklists['lt-list'] || []}
            onUpdate={items => setList('lt-list', items)}
            placeholder="Přidat dlouhodobý cíl..."
          />
        </div>
      </div>

      <div style={{ height: 20 }} />

      {/* Month 1 actions */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--primary-light)' }}>🗓️</span>
          Konkrétní kroky – Měsíc 1
        </div>
        <div className="info-banner">
          💡 BUDU NASÁVAT, NEBUDU RADIT A ROZHODOVAT – udržím si nadhled, neponořím se do detailu!
        </div>
        <Checklist
          items={checklists['action-m1'] || []}
          onUpdate={items => setList('action-m1', items)}
          placeholder="Přidat akci pro 1. měsíc..."
        />
      </div>

      {/* Month 3-6 actions */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--green-light)' }}>📋</span>
          Měsíc 3–6: Další kroky
        </div>
        <Checklist
          items={checklists['action-m36'] || []}
          onUpdate={items => setList('action-m36', items)}
          placeholder="Přidat akci..."
        />
      </div>

      {/* Needs */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--red-light)' }}>🛠️</span>
          Co / Koho k tomu potřebuji?
        </div>
        <Checklist
          items={checklists['needs-list'] || []}
          onUpdate={items => setList('needs-list', items)}
          placeholder="Přidat potřebu / zdroj..."
        />
      </div>
    </div>
  )
}

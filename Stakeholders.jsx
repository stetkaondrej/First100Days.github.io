const mkId = () => Math.random().toString(36).slice(2, 9)

const TYPES = ['šéf', 'tým', 'kolega', 'klient', 'partner', 'jiný']

const TYPE_CLASS = {
  šéf:     'type-badge type-sef',
  tým:     'type-badge type-tym',
  kolega:  'type-badge type-kolega',
  klient:  'type-badge type-klient',
  partner: 'type-badge type-kolega',
  jiný:    'type-badge type-klient',
}

function Row({ s, onChange, onDelete }) {
  const patch = (field, val) => onChange({ ...s, [field]: val })
  return (
    <tr>
      <td>
        <input className="td-input" value={s.name} onChange={e => patch('name', e.target.value)} placeholder="Jméno / Role" />
      </td>
      <td>
        <select className="td-select" value={s.typ} onChange={e => patch('typ', e.target.value)}>
          {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>
      </td>
      <td>
        <textarea
          className="td-textarea" rows={2}
          value={s.needThem} onChange={e => patch('needThem', e.target.value)}
          placeholder="Co od nich potřebuji?"
        />
      </td>
      <td>
        <textarea
          className="td-textarea" rows={2}
          value={s.needMe} onChange={e => patch('needMe', e.target.value)}
          placeholder="Co oni potřebují ode mě?"
        />
      </td>
      <td>
        <input className="td-input" value={s.when} onChange={e => patch('when', e.target.value)} placeholder="Termín" style={{ width: 80 }} />
      </td>
      <td style={{ textAlign: 'center' }}>
        <input type="checkbox" className="td-check" checked={s.done} onChange={e => patch('done', e.target.checked)} title="Hotovo" />
      </td>
      <td>
        <button className="row-del" onClick={onDelete}>×</button>
      </td>
    </tr>
  )
}

export default function Stakeholders({ data, update }) {
  const { stakeholders } = data

  const set = (list) => update(prev => ({ ...prev, stakeholders: list }))

  const change = (id, s) => set(stakeholders.map(x => x.id === id ? s : x))
  const remove = (id)    => set(stakeholders.filter(x => x.id !== id))
  const add    = ()      => set([...stakeholders, {
    id: mkId(), name: '', typ: 'kolega', needThem: '', needMe: '', when: '', done: false,
  }])

  const doneCount = stakeholders.filter(s => s.done).length

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-title">Stakeholder Mapa</div>
          <div className="section-subtitle">
            Klíčové vztahy – {doneCount} / {stakeholders.length} schůzek hotovo
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--purple-light)' }}>🗺️</span>
          Klíčoví lidé
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Jméno / Role</th>
                <th>Typ</th>
                <th>Co od nich potřebuji?</th>
                <th>Co oni potřebují ode mě?</th>
                <th>Kdy?</th>
                <th>✓</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {stakeholders.map(s => (
                <Row
                  key={s.id}
                  s={s}
                  onChange={updated => change(s.id, updated)}
                  onDelete={() => remove(s.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
        <button className="add-row-btn" onClick={add}>+ Přidat osobu</button>
      </div>

      {/* Summary badges */}
      <div className="card">
        <div className="card-title">
          <span className="card-icon" style={{ background: 'var(--green-light)' }}>📊</span>
          Přehled podle typu
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {TYPES.map(t => {
            const count = stakeholders.filter(s => s.typ === t).length
            if (!count) return null
            return (
              <div key={t} style={{
                background: 'var(--gray-50)', border: '1.5px solid var(--gray-200)',
                borderRadius: 10, padding: '10px 16px', textAlign: 'center', minWidth: 80,
              }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--gray-800)' }}>{count}</div>
                <div style={{ fontSize: '.78rem', color: 'var(--gray-500)' }}>{t}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'

const mkId = () => Math.random().toString(36).slice(2, 9)

export default function Checklist({ items = [], onUpdate, placeholder = 'Přidat...' }) {
  const [inputVal, setInputVal] = useState('')

  const toggle = (id) =>
    onUpdate(items.map(i => i.id === id ? { ...i, done: !i.done } : i))

  const remove = (id) =>
    onUpdate(items.filter(i => i.id !== id))

  const changeText = (id, text) =>
    onUpdate(items.map(i => i.id === id ? { ...i, text } : i))

  const add = () => {
    const val = inputVal.trim()
    if (!val) return
    onUpdate([...items, { id: mkId(), text: val, done: false }])
    setInputVal('')
  }

  return (
    <>
      <ul className="checklist">
        {items.map(item => (
          <li key={item.id} className={`checklist-item${item.done ? ' done' : ''}`}>
            <button className="check-box" onClick={() => toggle(item.id)} aria-label="Toggle">
              {item.done && '✓'}
            </button>
            <input
              className="item-text"
              value={item.text}
              onChange={e => changeText(item.id, e.target.value)}
            />
            <button className="item-del" onClick={() => remove(item.id)} aria-label="Odstranit">×</button>
          </li>
        ))}
      </ul>
      <div className="add-item-row">
        <input
          className="add-item-input"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder={placeholder}
        />
        <button className="add-item-btn" onClick={add}>+</button>
      </div>
    </>
  )
}

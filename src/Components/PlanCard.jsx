import { useState } from 'react'

function PlanCard({ entry, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(entry)

  const setField = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const handleSave = () => {
    if (!draft.title.trim() || !draft.category.trim()) {
      return
    }

    onUpdate(entry.id, {
      title: draft.title.trim(),
      category: draft.category.trim(),
      dueDate: draft.dueDate.trim(),
      priority: draft.priority,
      note: draft.note.trim(),
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraft(entry)
    setIsEditing(false)
  }

  return (
    <article className="user-card">
      <div className="user-main">
        {isEditing ? (
          <div className="inline-edit-grid">
            <input
              type="text"
              value={draft.title}
              onChange={(event) => setField('title', event.target.value)}
              placeholder="Baslik"
            />
            <input
              type="text"
              value={draft.category}
              onChange={(event) => setField('category', event.target.value)}
              placeholder="Kategori"
            />
            <input
              type="date"
              value={draft.dueDate}
              onChange={(event) => setField('dueDate', event.target.value)}
            />
            <select
              value={draft.priority}
              onChange={(event) => setField('priority', event.target.value)}
            >
              <option>Dusuk</option>
              <option>Orta</option>
              <option>Yuksek</option>
            </select>
            <input
              type="text"
              value={draft.note}
              onChange={(event) => setField('note', event.target.value)}
              placeholder="Not"
            />
          </div>
        ) : (
          <>
            <h3>{entry.title}</h3>
            <p>Kategori: {entry.category}</p>
            <p>Tarih: {entry.dueDate || '-'}</p>
            <p>Oncelik: {entry.priority}</p>
            <p>Not: {entry.note || '-'}</p>
          </>
        )}
      </div>

      <div className="card-actions">
        {isEditing ? (
          <>
            <button className="ghost-btn" type="button" onClick={handleSave}>
              Kaydet
            </button>
            <button className="danger-btn" type="button" onClick={handleCancel}>
              Vazgec
            </button>
          </>
        ) : (
          <>
            <button className="ghost-btn" type="button" onClick={() => setIsEditing(true)}>
              Duzenle
            </button>
            <button className="danger-btn" type="button" onClick={() => onDelete(entry.id)}>
              Sil
            </button>
          </>
        )}
      </div>
    </article>
  )
}

export default PlanCard

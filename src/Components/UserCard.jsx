import { useState } from 'react'

function UserCard({ user, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(user)

  const setField = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const handleSave = () => {
    if (!draft.fullName.trim() || !draft.email.trim()) {
      return
    }

    onUpdate(user.id, {
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      company: draft.company.trim(),
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraft(user)
    setIsEditing(false)
  }

  return (
    <article className="user-card">
      <div className="user-main">
        {isEditing ? (
          <div className="inline-edit-grid">
            <input
              type="text"
              value={draft.fullName}
              onChange={(event) => setField('fullName', event.target.value)}
              placeholder="Ad Soyad"
            />
            <input
              type="email"
              value={draft.email}
              onChange={(event) => setField('email', event.target.value)}
              placeholder="Email"
            />
            <input
              type="text"
              value={draft.phone}
              onChange={(event) => setField('phone', event.target.value)}
              placeholder="Telefon"
            />
            <input
              type="text"
              value={draft.company}
              onChange={(event) => setField('company', event.target.value)}
              placeholder="Sirket"
            />
          </div>
        ) : (
          <>
            <h3>{user.fullName}</h3>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone || '-'}</p>
            <p>🏢 {user.company || '-'}</p>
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
            <button className="danger-btn" type="button" onClick={() => onDelete(user.id)}>
              Sil
            </button>
          </>
        )}
      </div>
    </article>
  )
}

export default UserCard

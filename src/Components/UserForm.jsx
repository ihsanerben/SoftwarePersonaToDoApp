import { useState } from 'react'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
}

function UserForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.fullName.trim() || !form.email.trim()) {
      return
    }

    onAdd(form)
    setForm(initialForm)
  }

  return (
    <section className="panel form-panel">
      <h2 className="panel-title">Yeni Kayit</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Ad Soyad *</span>
          <input
            type="text"
            placeholder="Ornek: Ahmet Yilmaz"
            value={form.fullName}
            onChange={(event) => setField('fullName', event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Email *</span>
          <input
            type="email"
            placeholder="Ornek: ahmet@email.com"
            value={form.email}
            onChange={(event) => setField('email', event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Telefon</span>
          <input
            type="text"
            placeholder="Ornek: 0532 123 4567"
            value={form.phone}
            onChange={(event) => setField('phone', event.target.value)}
          />
        </label>

        <label className="field">
          <span>Sirket</span>
          <input
            type="text"
            placeholder="Ornek: ABC Teknoloji"
            value={form.company}
            onChange={(event) => setField('company', event.target.value)}
          />
        </label>

        <button className="primary-btn" type="submit">
          Kaydi Olustur
        </button>
      </form>
    </section>
  )
}

export default UserForm

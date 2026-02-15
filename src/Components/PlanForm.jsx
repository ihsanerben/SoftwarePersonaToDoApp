import { useState } from 'react'

const initialForm = {
  title: '',
  category: '',
  dueDate: '',
  priority: 'Orta',
  note: '',
}

function PlanForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.title.trim() || !form.category.trim()) {
      return
    }

    onAdd(form)
    setForm(initialForm)
  }

  return (
    <section className="panel form-panel">
      <h2 className="panel-title">Yeni Plan Kaydi</h2>

      <form className="user-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Baslik *</span>
          <input
            type="text"
            placeholder="Ornek: UI Revizyon Toplantisi"
            value={form.title}
            onChange={(event) => setField('title', event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Kategori *</span>
          <input
            type="text"
            placeholder="Ornek: Is, Egitim, Kisisel"
            value={form.category}
            onChange={(event) => setField('category', event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Son Tarih</span>
          <input
            type="date"
            value={form.dueDate}
            onChange={(event) => setField('dueDate', event.target.value)}
          />
        </label>

        <label className="field">
          <span>Oncelik</span>
          <select
            value={form.priority}
            onChange={(event) => setField('priority', event.target.value)}
          >
            <option>Dusuk</option>
            <option>Orta</option>
            <option>Yuksek</option>
          </select>
        </label>

        <label className="field">
          <span>Not</span>
          <textarea
            rows="3"
            placeholder="Kisa not..."
            value={form.note}
            onChange={(event) => setField('note', event.target.value)}
          />
        </label>

        <button className="primary-btn" type="submit">
          Plani Ekle
        </button>
      </form>
    </section>
  )
}

export default PlanForm

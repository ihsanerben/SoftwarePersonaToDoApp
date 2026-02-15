import { useEffect, useState } from 'react'
import PlanForm from '../Components/PlanForm'
import PlanList from '../Components/PlanList'
import { createEntry } from '../Interfaces/entry'

const STORAGE_KEY = 'planner-crud-v2'

function PlanPage() {
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  const handleAddEntry = (form) => {
    setEntries((current) => [createEntry(form), ...current])
  }

  const handleDeleteEntry = (id) => {
    setEntries((current) => current.filter((entry) => entry.id !== id))
  }

  const handleUpdateEntry = (id, updates) => {
    setEntries((current) =>
      current.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)),
    )
  }

  return (
    <main className="app-shell">
      <section className="brand-strip">
        <p className="eyebrow">Frontend CRUD Studio</p>
        <h1>Plan Takip Panosu</h1>
        <div className="meta-pills">
          <span>Toplam Plan: {entries.length}</span>
          <span>Akis: Gunluk</span>
        </div>
      </section>

      <div className="layout">
        <PlanForm onAdd={handleAddEntry} />
        <PlanList entries={entries} onDelete={handleDeleteEntry} onUpdate={handleUpdateEntry} />
      </div>
    </main>
  )
}

export default PlanPage

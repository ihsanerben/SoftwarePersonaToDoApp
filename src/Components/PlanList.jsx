import PlanCard from './PlanCard'

function PlanList({ entries, onDelete, onUpdate }) {
  return (
    <section className="panel list-panel">
      <h2 className="panel-title">Plan Kartlari</h2>

      {entries.length ? (
        <div className="users-grid">
          {entries.map((entry) => (
            <PlanCard key={entry.id} entry={entry} onDelete={onDelete} onUpdate={onUpdate} />
          ))}
        </div>
      ) : (
        <p className="empty">Kayit yok. Soldaki formdan bir plan olustur.</p>
      )}
    </section>
  )
}

export default PlanList

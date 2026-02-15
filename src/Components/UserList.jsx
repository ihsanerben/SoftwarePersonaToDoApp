import UserCard from './UserCard'

function UserList({ users, onDelete, onUpdate }) {
  return (
    <section className="panel list-panel">
      <h2 className="panel-title">Kayit Akisi</h2>

      {users.length ? (
        <div className="users-grid">
          {users.map((user) => (
            <UserCard key={user.id} user={user} onDelete={onDelete} onUpdate={onUpdate} />
          ))}
        </div>
      ) : (
        <p className="empty">Henuz kayit yok. Soldaki panelden yeni kayit ekleyebilirsin.</p>
      )}
    </section>
  )
}

export default UserList

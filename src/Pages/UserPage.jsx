import { useEffect, useState } from 'react'
import UserForm from '../Components/UserForm'
import UserList from '../Components/UserList'
import { createUser } from '../Interfaces/user'

const STORAGE_KEY = 'frontend-user-crud-app'

function UserPage() {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
  }, [users])

  const handleAddUser = (form) => {
    setUsers((current) => [createUser(form), ...current])
  }

  const handleDeleteUser = (id) => {
    setUsers((current) => current.filter((user) => user.id !== id))
  }

  const handleUpdateUser = (id, updates) => {
    setUsers((current) =>
      current.map((user) => (user.id === id ? { ...user, ...updates } : user)),
    )
  }

  return (
    <main className="app-shell">
      <section className="brand-strip">
        <p className="eyebrow">Frontend CRUD Studio</p>
        <h1>Kullanici Yonetim Panosu</h1>
        <div className="meta-pills">
          <span>Toplam Kayit: {users.length}</span>
          <span>Durum: Aktif</span>
        </div>
      </section>

      <div className="layout">
        <UserForm onAdd={handleAddUser} />
        <UserList users={users} onDelete={handleDeleteUser} onUpdate={handleUpdateUser} />
      </div>
    </main>
  )
}

export default UserPage

import { useEffect, useMemo, useState } from 'react'
import TodoForm from '../Components/TodoForm'
import TodoList from '../Components/TodoList'
import { createTodo } from '../Interfaces/todo'

const STORAGE_KEY = 'todo-app-items'

function TodoPage() {
  const [todos, setTodos] = useState(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY)
      return cached ? JSON.parse(cached) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const stats = useMemo(() => {
    const completed = todos.filter((todo) => todo.completed).length
    return {
      total: todos.length,
      completed,
      pending: todos.length - completed,
    }
  }, [todos])

  const handleAddTodo = (title) => {
    setTodos((current) => [createTodo(title), ...current])
  }

  const handleToggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const handleDeleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  const handleUpdateTodo = (id, title) => {
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, title } : todo)),
    )
  }

  return (
    <main className="todo-page">
      <section className="todo-card">
        <header>
          <h1>To-Do List</h1>
          <p>Frontend CRUD: Ekle, Listele, Guncelle, Sil</p>
        </header>

        <TodoForm onAdd={handleAddTodo} />

        <div className="stats-grid">
          <article>
            <span>Toplam</span>
            <strong>{stats.total}</strong>
          </article>
          <article>
            <span>Tamamlanan</span>
            <strong>{stats.completed}</strong>
          </article>
          <article>
            <span>Bekleyen</span>
            <strong>{stats.pending}</strong>
          </article>
        </div>

        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
          onUpdate={handleUpdateTodo}
        />
      </section>
    </main>
  )
}

export default TodoPage

import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      return
    }

    onAdd(title)
    setTitle('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        placeholder="Yeni gorev ekle..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        Ekle
      </button>
    </form>
  )
}

export default TodoForm

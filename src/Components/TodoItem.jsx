import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(todo.title)

  const handleSave = () => {
    const nextTitle = draftTitle.trim()

    if (!nextTitle) {
      return
    }

    onUpdate(todo.id, nextTitle)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraftTitle(todo.title)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
      </label>

      {isEditing ? (
        <input
          className="todo-edit-input"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          maxLength={120}
        />
      ) : (
        <p className="todo-title">{todo.title}</p>
      )}

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="btn btn-save" type="button" onClick={handleSave}>
              Kaydet
            </button>
            <button className="btn btn-ghost" type="button" onClick={handleCancel}>
              Vazgec
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Guncelle
            </button>
            <button className="btn btn-danger" type="button" onClick={() => onDelete(todo.id)}>
              Sil
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default TodoItem

export const createEntry = ({ title, category, dueDate, priority, note }) => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  category: category.trim(),
  dueDate: dueDate.trim(),
  priority,
  note: note.trim(),
  createdAt: new Date().toISOString(),
})

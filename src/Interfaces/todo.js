export const createTodo = (title) => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  completed: false,
  createdAt: new Date().toISOString(),
})

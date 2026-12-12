import TodoItem from './TodoItem.jsx'

function TodoList({ todos, onToggle, onDelete, emptyMessage = 'Belum ada tugas', emptyHint = '' }) {
  if (todos.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-sand/60 px-6 py-14 text-center">
        <p className="font-display text-2xl font-medium text-ink">{emptyMessage}</p>
        {emptyHint && <p className="mt-2 text-sm text-ink">{emptyHint}</p>}
      </div>
    )
  }

  return (
    <ul aria-label="Daftar tugas" className="space-y-2.5">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default TodoList

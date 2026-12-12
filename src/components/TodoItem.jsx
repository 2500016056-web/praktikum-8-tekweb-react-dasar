function TodoItem({ todo, onToggle, onDelete }) {
  const checkboxId = `todo-${todo.id}`

  return (
    <li
      className={
        todo.completed
          ? 'item-enter flex items-center gap-1 rounded-3xl bg-sand/70 py-1.5 pr-2 pl-1 transition-colors duration-300 sm:pr-3'
          : 'item-enter flex items-center gap-1 rounded-3xl bg-sand py-1.5 pr-2 pl-1 shadow-soft transition-colors duration-300 sm:pr-3'
      }
    >
      <input
        type="checkbox"
        id={checkboxId}
        className="check"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <label htmlFor={checkboxId} className="min-w-0 flex-1 py-2.5 break-words">
        <span className="strike" data-done={todo.completed}>
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Hapus tugas "${todo.text}"`}
        className="min-h-11 shrink-0 rounded-full border-[1.5px] border-rust px-4 text-sm font-semibold text-rust transition-colors duration-300 hover:bg-rust hover:text-sand active:bg-rust-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
      >
        Hapus
      </button>
    </li>
  )
}

export default TodoItem

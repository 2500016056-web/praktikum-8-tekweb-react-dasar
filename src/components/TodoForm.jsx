import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()

    if (trimmed === '') {
      setError('Tugas tidak boleh kosong.')
      return
    }

    onAdd(trimmed)
    setText('')
    setError('')
  }

  function handleChange(e) {
    setText(e.target.value)
    if (error) setError('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-sand p-5 shadow-soft sm:p-6">
      <label htmlFor="new-todo" className="block font-display text-xl font-medium">
        Tambah tugas baru
      </label>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          id="new-todo"
          type="text"
          placeholder="Misal: laporan praktikum"
          value={text}
          onChange={handleChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'todo-form-error' : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-2xl border-[1.5px] border-oat bg-oat/35 px-4 text-base placeholder:text-ink-soft transition-colors duration-300 hover:border-moss focus:outline-none focus-visible:border-moss-deep focus-visible:bg-oat/20 focus-visible:ring-2 focus-visible:ring-moss-deep/30 aria-invalid:border-rust aria-invalid:ring-2 aria-invalid:ring-rust/25"
        />
        <button
          type="submit"
          className="min-h-12 rounded-2xl bg-moss-deep px-6 text-sm font-semibold text-sand transition-colors duration-300 hover:bg-moss-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-deep active:translate-y-px"
        >
          Tambah
        </button>
      </div>
      {error && (
        <p id="todo-form-error" role="alert" className="mt-2 text-sm font-semibold text-rust">
          {error}
        </p>
      )}
    </form>
  )
}

export default TodoForm

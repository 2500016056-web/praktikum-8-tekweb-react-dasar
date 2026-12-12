import { useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

const FILTERS = [
  { value: 'semua', label: 'Semua', title: 'Semua tugas' },
  { value: 'aktif', label: 'Aktif', title: 'Tugas aktif' },
  { value: 'selesai', label: 'Selesai', title: 'Tugas selesai' },
]

const EMPTY_MESSAGES = {
  semua: 'Belum ada tugas',
  aktif: 'Tidak ada tugas aktif',
  selesai: 'Belum ada tugas yang selesai',
}

const today = new Date().toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('semua')

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, completed: false }
    setTodos((prev) => [...prev, newTodo])
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const counts = {
    semua: totalCount,
    aktif: totalCount - completedCount,
    selesai: completedCount,
  }
  const nextTodo = todos.find((todo) => !todo.completed)
  const activeFilter = FILTERS.find((f) => f.value === filter)

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed
    if (filter === 'selesai') return todo.completed
    return true
  })

  const stats = [
    { label: 'Total', value: totalCount },
    { label: 'Aktif', value: counts.aktif },
    { label: 'Selesai', value: completedCount },
  ]

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14 lg:py-16">
      {/* Kolom ringkasan */}
      <aside className="lg:sticky lg:top-16 lg:self-start">
        <p className="text-sm font-medium text-ink">{today}</p>
        <h1 className="mt-1 font-display text-5xl font-semibold tracking-tight text-ink">
          To-Do List
        </h1>

        <dl className="mt-8 grid grid-cols-3 gap-2.5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-sand px-4 py-4 shadow-soft">
              <dt className="text-xs font-semibold text-ink-soft">{s.label}</dt>
              <dd className="mt-1 font-display text-4xl font-medium tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>

        {totalCount > 0 && (
          <div className="mt-4 rounded-3xl bg-moss-deep px-5 py-4 text-sand shadow-soft">
            <p className="text-xs font-semibold opacity-80">Berikutnya</p>
            {nextTodo ? (
              <p className="mt-1 font-display text-lg font-medium break-words">{nextTodo.text}</p>
            ) : (
              <p className="mt-1 font-display text-lg font-medium">Semua tugas sudah selesai.</p>
            )}
          </div>
        )}

        {totalCount > 0 && (
          <div className="mt-8">
            <p id="filter-label" className="mb-2 text-xs font-semibold text-ink">
              Tampilkan
            </p>
            <div
              role="group"
              aria-labelledby="filter-label"
              className="flex gap-1 rounded-full bg-sand/55 p-1 lg:flex-col lg:rounded-3xl"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={filter === f.value}
                  onClick={() => setFilter(f.value)}
                  className="group flex min-h-11 flex-1 items-center justify-between gap-2 rounded-full px-4 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-sand focus-visible:outline-2 focus-visible:outline-moss-deep aria-pressed:bg-moss-deep aria-pressed:text-sand lg:flex-none"
                >
                  {f.label}{' '}
                  <span className="rounded-full bg-sand px-2 text-xs tabular-nums text-ink group-aria-pressed:bg-sand/20 group-aria-pressed:text-sand">
                    {counts[f.value]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Kolom kerja */}
      <main className="mt-10 lg:mt-0">
        <TodoForm onAdd={addTodo} />

        <section aria-labelledby="list-title" className="mt-10">
          <div className="mb-4 flex items-baseline justify-between px-1">
            <h2 id="list-title" className="font-display text-2xl font-medium">
              {activeFilter.title}
            </h2>
            <span className="text-sm font-medium text-ink tabular-nums">
              {visibleTodos.length} tugas
            </span>
          </div>

          <TodoList
            todos={visibleTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            emptyMessage={totalCount === 0 ? 'Belum ada tugas' : EMPTY_MESSAGES[filter]}
            emptyHint={totalCount === 0 ? 'Tulis tugas di form di atas, lalu tekan Tambah.' : ''}
          />
        </section>
      </main>
    </div>
  )
}

export default App

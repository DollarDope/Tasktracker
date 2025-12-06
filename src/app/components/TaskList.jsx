'use client'
import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
        No tasks yet. Add one above.
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {tasks.map((t) => (
        <li key={t.id}>
          <TaskItem task={t} onToggle={onToggle} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}


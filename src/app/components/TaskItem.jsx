'use client'

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-start justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex-1">
        <div className={`text-sm font-medium ${task.completed ? 'text-zinc-500 line-through' : ''}`}>{task.title}</div>
        {task.description ? (
          <div className={`mt-1 text-xs ${task.completed ? 'text-zinc-400' : 'text-zinc-600 dark:text-zinc-400'}`}>{task.description}</div>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="h-9 rounded-md border border-zinc-200 px-3 text-sm transition-colors hover:bg-black/[.04] dark:border-zinc-700 dark:hover:bg-[#1a1a1a]"
        >
          {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="h-9 rounded-md bg-red-600 px-3 text-sm text-white transition-colors hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  )
}


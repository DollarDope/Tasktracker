'use client'
import { useEffect, useMemo, useState } from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'

export default function TaskTracker() {
  const storageKey = 'task_tracker_tasks'
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
    } catch {}
  }, [tasks])

  const addTask = (title, description) => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`
    const next = { id, title, description: description || '', completed: false, createdAt: Date.now() }
    setTasks((prev) => [next, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((t) => t.completed).length
    return { total, done }
  }, [tasks])

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Task Tracker</h1>
        <div className="text-sm text-zinc-600 dark:text-zinc-400">{stats.done}/{stats.total} completed</div>
      </div>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  )
}


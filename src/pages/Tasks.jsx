import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import { useTasks } from '../hooks/useTasks'
import { useSubjects } from '../hooks/useSubjects'

const schema = yup.object({
  title:     yup.string().min(3, 'At least 3 characters').required('Title is required'),
  subjectId: yup.string().required('Select a subject'),
  priority:  yup.string().required(),
  dueDate:   yup.string().required('Due date is required'),
})

const PRIORITY_STYLES = {
  Low:    { bg: '#dcfce7', color: '#15803d' },
  Medium: { bg: '#fef9c3', color: '#854d0e' },
  High:   { bg: '#fee2e2', color: '#991b1b' },
}

const TABS = ['All', 'Pending', 'Completed', 'Overdue']

const inputStyle = {
  width: '100%', padding: '9px 12px', borderRadius: 8,
  border: '1.5px solid #e2e8f0', fontSize: 14, outline: 'none',
  fontFamily: 'inherit', background: '#fff',
}

export default function Tasks() {
  const { tasks, pending, completed, overdue, addTask, toggleTask, deleteTask } = useTasks()
  const { subjects } = useSubjects()

  const [tab, setTab]         = useState('All')
  const [search, setSearch]   = useState('')
  const [priority, setPriority] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { priority: 'Medium' },
  })

  const onSubmit = (data) => {
    addTask(data)
    toast.success('Task added!')
    reset()
    setShowForm(false)
  }

  const today = new Date().toISOString().split('T')[0]

  const getTabTasks = () => {
    switch (tab) {
      case 'Pending':   return pending
      case 'Completed': return completed
      case 'Overdue':   return overdue
      default:          return tasks
    }
  }

  const filtered = getTabTasks().filter(t => {
    const matchSearch   = t.title.toLowerCase().includes(search.toLowerCase())
    const matchPriority = priority === 'All' || t.priority === priority
    return matchSearch && matchPriority
  })

  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || '—'
  const getSubjectColor = (id) => subjects.find(s => s.id === id)?.color || '#94a3b8'

  const card = { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0' }

  return (
    <div style={{ maxWidth: 860 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1e1b4b', fontFamily: "'Space Grotesk', sans-serif" }}>
            Tasks
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 14 }}>{tasks.length} total · {overdue.length} overdue</p>
        </div>
        <button
          onClick={() => setShowForm(p => !p)}
          style={{
            padding: '9px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: '#6366f1', color: '#fff', fontWeight: 600, fontSize: 14, fontFamily: 'inherit',
          }}
        >
          {showForm ? '✕ Cancel' : '+ Add Task'}
        </button>
      </div>

      {/* Add Task Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ ...card, marginBottom: 20, padding: '1.25rem' }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <p style={{ fontWeight: 600, marginBottom: 14, color: '#1e293b' }}>New Task</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <input {...register('title')} placeholder="Task title" style={inputStyle} />
                  {errors.title && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{errors.title.message}</p>}
                </div>
                <div>
                  <select {...register('subjectId')} style={inputStyle}>
                    <option value="">Select subject</option>
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  {errors.subjectId && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{errors.subjectId.message}</p>}
                </div>
                <div>
                  <select {...register('priority')} style={inputStyle}>
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                  </select>
                </div>
                <div>
                  <input {...register('dueDate')} type="date" style={inputStyle} />
                  {errors.dueDate && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{errors.dueDate.message}</p>}
                </div>
                <div>
                  <button type="submit" style={{
                    width: '100%', padding: '9px', borderRadius: 8, border: 'none',
                    background: '#6366f1', color: '#fff', fontWeight: 600, fontSize: 14,
                    cursor: 'pointer', fontFamily: 'inherit',
                  }}>
                    Create Task
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div style={{ ...card, padding: '1rem 1.25rem', marginBottom: 16 }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
          {TABS.map(t => (
            <button
              key={t} onClick={() => setTab(t)}
              style={{
                padding: '6px 14px', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
                background: tab === t ? '#6366f1' : '#f1f5f9',
                color: tab === t ? '#fff' : '#64748b',
                transition: 'all 0.15s',
              }}
            >
              {t}
              {t === 'Overdue' && overdue.length > 0 && (
                <span style={{
                  marginLeft: 6, background: '#ef4444', color: '#fff',
                  borderRadius: 99, fontSize: 10, padding: '1px 5px',
                }}>
                  {overdue.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search + Priority */}
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search tasks…"
            style={{ ...inputStyle, flex: 1 }}
          />
          <select
            value={priority} onChange={e => setPriority(e.target.value)}
            style={{ ...inputStyle, width: 160 }}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <AnimatePresence>
          {filtered.map((task, i) => {
            const isOverdue = !task.completed && task.dueDate < today
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  ...card,
                  padding: '0.9rem 1.25rem',
                  display: 'flex', alignItems: 'center', gap: 14,
                  opacity: task.completed ? 0.65 : 1,
                  borderLeft: `4px solid ${getSubjectColor(task.subjectId)}`,
                }}
              >
                {/* Checkbox */}
                <div
                  onClick={() => { toggleTask(task.id); toast.success(task.completed ? 'Task reopened' : 'Task completed! 🎉') }}
                  style={{
                    width: 22, height: 22, borderRadius: 6, border: '2px solid',
                    borderColor: task.completed ? '#6366f1' : '#cbd5e1',
                    background: task.completed ? '#6366f1' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', flexShrink: 0,
                  }}
                >
                  {task.completed && <span style={{ color: '#fff', fontSize: 12 }}>✓</span>}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontSize: 14, fontWeight: 500, color: '#1e293b',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {task.title}
                  </p>
                  <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                    {getSubjectName(task.subjectId)} · Due {task.dueDate}
                    {isOverdue && <span style={{ color: '#ef4444', marginLeft: 6 }}>● Overdue</span>}
                  </p>
                </div>

                {/* Priority Badge */}
                <span style={{
                  padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600,
                  background: PRIORITY_STYLES[task.priority]?.bg,
                  color: PRIORITY_STYLES[task.priority]?.color,
                  flexShrink: 0,
                }}>
                  {task.priority}
                </span>

                {/* Delete */}
                <button
                  onClick={() => { deleteTask(task.id); toast.success('Task deleted') }}
                  style={{
                    padding: '4px 8px', borderRadius: 6, border: '1px solid #fecaca',
                    background: '#fef2f2', color: '#ef4444', cursor: 'pointer', fontSize: 12,
                    flexShrink: 0,
                  }}
                >
                  ✕
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
          <p style={{ fontSize: 36, marginBottom: 10 }}>✓</p>
          <p style={{ fontSize: 15, fontWeight: 500 }}>No tasks here</p>
          <p style={{ fontSize: 13 }}>Try a different tab or add a new task</p>
        </div>
      )}
    </div>
  )
}

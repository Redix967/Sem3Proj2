import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import { useSubjects } from '../hooks/useSubjects'

const COLORS = ['#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f43f5e','#84cc16']

const STATUS_STYLES = {
  'Not Started':   { bg: '#f1f5f9', color: '#64748b' },
  'In Progress':   { bg: '#dbeafe', color: '#1d4ed8' },
  'Completed':     { bg: '#dcfce7', color: '#15803d' },
  'Needs Revision':{ bg: '#fef3c7', color: '#92400e' },
}

const subjectSchema = yup.object({
  name:  yup.string().min(2, 'At least 2 characters').required('Subject name is required'),
  color: yup.string().required(),
})

const card = { background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' }

export default function Subjects() {
  const { subjects, addSubject, deleteSubject, addTopic, updateTopicStatus, deleteTopic } = useSubjects()
  const [showForm, setShowForm]         = useState(false)
  const [expandedId, setExpandedId]     = useState(null)
  const [newTopicText, setNewTopicText] = useState({})
  const [selectedColor, setSelectedColor] = useState(COLORS[0])

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(subjectSchema),
    defaultValues: { color: COLORS[0] },
  })

  const onSubmit = (data) => {
    addSubject({ ...data, color: selectedColor })
    toast.success(`Subject "${data.name}" created!`)
    reset()
    setShowForm(false)
    setSelectedColor(COLORS[0])
  }

  const handleAddTopic = (subjectId) => {
    const text = (newTopicText[subjectId] || '').trim()
    if (!text) return
    addTopic(subjectId, text)
    setNewTopicText(p => ({ ...p, [subjectId]: '' }))
    toast.success('Topic added!')
  }

  const inputStyle = {
    width: '100%', padding: '9px 12px', borderRadius: 8,
    border: '1.5px solid #e2e8f0', fontSize: 14, outline: 'none',
    fontFamily: 'inherit',
  }

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1e1b4b', fontFamily: "'Space Grotesk', sans-serif" }}>
            Subjects
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 14 }}>{subjects.length} subjects · manage topics below</p>
        </div>
        <button
          onClick={() => setShowForm(p => !p)}
          style={{
            padding: '9px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: '#6366f1', color: '#fff', fontWeight: 600, fontSize: 14,
            fontFamily: 'inherit',
          }}
        >
          {showForm ? '✕ Cancel' : '+ Add Subject'}
        </button>
      </div>

      {/* Add Subject Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ ...card, marginBottom: 20, padding: '1.25rem' }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <p style={{ fontWeight: 600, marginBottom: 12, color: '#1e293b' }}>New Subject</p>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <input {...register('name')} placeholder="Subject name" style={inputStyle} />
                  {errors.name && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{errors.name.message}</p>}
                </div>
                <div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {COLORS.map(c => (
                      <div
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        style={{
                          width: 26, height: 26, borderRadius: '50%', background: c, cursor: 'pointer',
                          border: selectedColor === c ? '3px solid #1e1b4b' : '2px solid transparent',
                          transition: 'all 0.15s',
                        }}
                      />
                    ))}
                  </div>
                </div>
                <button type="submit" style={{
                  padding: '9px 20px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  background: '#6366f1', color: '#fff', fontWeight: 600, fontSize: 14, fontFamily: 'inherit',
                }}>
                  Create
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subject Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {subjects.map((subject, si) => (
          <motion.div
            key={subject.id} style={card}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.05 }}
          >
            {/* Subject Header */}
            <div
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1rem 1.25rem', cursor: 'pointer',
                borderLeft: `4px solid ${subject.color}`,
              }}
              onClick={() => setExpandedId(expandedId === subject.id ? null : subject.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: subject.color, display: 'inline-block',
                }} />
                <span style={{ fontWeight: 600, fontSize: 15, color: '#1e293b' }}>{subject.name}</span>
                <span style={{
                  fontSize: 11, color: '#94a3b8',
                  background: '#f1f5f9', padding: '2px 8px', borderRadius: 99,
                }}>
                  {subject.topics.length} topics
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button
                  onClick={e => { e.stopPropagation(); deleteSubject(subject.id); toast.success('Subject deleted') }}
                  style={{
                    padding: '4px 10px', borderRadius: 6, border: '1px solid #fecaca',
                    background: '#fef2f2', color: '#ef4444', cursor: 'pointer', fontSize: 12,
                  }}
                >
                  Delete
                </button>
                <span style={{ color: '#94a3b8', fontSize: 16 }}>
                  {expandedId === subject.id ? '▲' : '▼'}
                </span>
              </div>
            </div>

            {/* Topics */}
            <AnimatePresence>
              {expandedId === subject.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ borderTop: '1px solid #f1f5f9', padding: '1rem 1.25rem' }}
                >
                  {subject.topics.length === 0 && (
                    <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 12 }}>No topics yet. Add one below.</p>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                    {subject.topics.map(topic => (
                      <div key={topic.id} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '8px 12px', borderRadius: 8, background: '#f8fafc',
                      }}>
                        <span style={{ fontSize: 14, color: '#1e293b' }}>{topic.name}</span>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <select
                            value={topic.status}
                            onChange={e => updateTopicStatus(subject.id, topic.id, e.target.value)}
                            style={{
                              padding: '3px 8px', borderRadius: 6, fontSize: 12, border: '1px solid #e2e8f0',
                              background: STATUS_STYLES[topic.status]?.bg || '#f1f5f9',
                              color: STATUS_STYLES[topic.status]?.color || '#64748b',
                              cursor: 'pointer', fontFamily: 'inherit',
                            }}
                          >
                            {Object.keys(STATUS_STYLES).map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => { deleteTopic(subject.id, topic.id); toast.success('Topic removed') }}
                            style={{
                              padding: '3px 8px', borderRadius: 6, border: '1px solid #fecaca',
                              background: '#fef2f2', color: '#ef4444', cursor: 'pointer', fontSize: 11,
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Topic */}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={newTopicText[subject.id] || ''}
                      onChange={e => setNewTopicText(p => ({ ...p, [subject.id]: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && handleAddTopic(subject.id)}
                      placeholder="New topic name…"
                      style={{
                        flex: 1, padding: '7px 12px', borderRadius: 8,
                        border: '1.5px solid #e2e8f0', fontSize: 13, outline: 'none', fontFamily: 'inherit',
                      }}
                    />
                    <button
                      onClick={() => handleAddTopic(subject.id)}
                      style={{
                        padding: '7px 14px', borderRadius: 8, border: 'none',
                        background: subject.color, color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 13,
                      }}
                    >
                      Add
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {subjects.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
          <p style={{ fontSize: 40, marginBottom: 12 }}>📚</p>
          <p style={{ fontSize: 16, fontWeight: 500 }}>No subjects yet</p>
          <p style={{ fontSize: 14 }}>Click "Add Subject" to get started</p>
        </div>
      )}
    </div>
  )
}

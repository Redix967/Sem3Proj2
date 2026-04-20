import React from 'react'
import { motion } from 'framer-motion'
import { useSubjects } from '../hooks/useSubjects'

const STATUS_CONFIG = {
  'Not Started':   { color: '#94a3b8', bg: '#f1f5f9', dot: '#94a3b8' },
  'In Progress':   { color: '#1d4ed8', bg: '#dbeafe', dot: '#3b82f6' },
  'Completed':     { color: '#15803d', bg: '#dcfce7', dot: '#22c55e' },
  'Needs Revision':{ color: '#92400e', bg: '#fef3c7', dot: '#f59e0b' },
}

export default function Revision() {
  const { subjects, updateTopicStatus } = useSubjects()

  const revisionTopics = subjects.flatMap(s =>
    s.topics
      .filter(t => t.status === 'Needs Revision' || t.status === 'In Progress')
      .map(t => ({ ...t, subjectName: s.name, subjectColor: s.color, subjectId: s.id }))
  )

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1e1b4b', fontFamily: "'Space Grotesk', sans-serif" }}>
          Revision Board
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>
          Topics that need your attention — mark them off as you go
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
        {Object.entries(STATUS_CONFIG).map(([status, cfg]) => {
          const count = subjects.flatMap(s => s.topics).filter(t => t.status === status).length
          return (
            <div key={status} style={{
              background: '#fff', borderRadius: 10, padding: '0.9rem 1rem',
              border: '1px solid #e2e8f0', borderTop: `3px solid ${cfg.dot}`,
            }}>
              <p style={{ fontSize: 10, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                {status}
              </p>
              <p style={{ fontSize: 26, fontWeight: 700, color: cfg.dot, fontFamily: "'Space Grotesk', sans-serif" }}>
                {count}
              </p>
            </div>
          )
        })}
      </div>

      {/* Needs Revision Section */}
      {revisionTopics.length > 0 && (
        <div style={{
          background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.25rem', marginBottom: 20,
        }}>
          <p style={{ fontWeight: 600, color: '#1e293b', marginBottom: 14, fontSize: 15 }}>
            Priority Topics ({revisionTopics.length})
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {revisionTopics.map((topic, i) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', borderRadius: 8, background: '#f8fafc',
                  borderLeft: `3px solid ${topic.subjectColor}`,
                }}
              >
                <div>
                  <p style={{ fontSize: 14, fontWeight: 500, color: '#1e293b' }}>{topic.name}</p>
                  <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{topic.subjectName}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 500,
                    background: STATUS_CONFIG[topic.status]?.bg,
                    color: STATUS_CONFIG[topic.status]?.color,
                  }}>
                    {topic.status}
                  </span>
                  {topic.status === 'Needs Revision' && (
                    <button
                      onClick={() => updateTopicStatus(topic.subjectId, topic.id, 'Completed')}
                      style={{
                        padding: '4px 12px', borderRadius: 6, border: 'none',
                        background: '#6366f1', color: '#fff', cursor: 'pointer',
                        fontSize: 12, fontWeight: 500, fontFamily: 'inherit',
                      }}
                    >
                      Mark Done
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All subjects breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {subjects.map((subject, si) => {
          const total = subject.topics.length
          const done  = subject.topics.filter(t => t.status === 'Completed').length
          const pct   = total ? Math.round((done / total) * 100) : 0

          return (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: si * 0.07 }}
              style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.25rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: subject.color, display: 'inline-block' }} />
                  <span style={{ fontWeight: 600, color: '#1e293b' }}>{subject.name}</span>
                </div>
                <span style={{ fontSize: 13, color: '#94a3b8' }}>{done}/{total} · {pct}%</span>
              </div>

              {/* Progress bar */}
              <div style={{ background: '#f1f5f9', borderRadius: 99, height: 6, marginBottom: 12 }}>
                <div style={{
                  width: `${pct}%`, height: '100%', borderRadius: 99,
                  background: subject.color, transition: 'width 0.5s ease',
                }} />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {subject.topics.map(t => (
                  <span key={t.id} style={{
                    padding: '4px 12px', borderRadius: 99, fontSize: 12,
                    background: STATUS_CONFIG[t.status]?.bg || '#f1f5f9',
                    color: STATUS_CONFIG[t.status]?.color || '#64748b',
                    fontWeight: 500,
                  }}>
                    {t.name}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {subjects.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
          <p style={{ fontSize: 36, marginBottom: 10 }}>↺</p>
          <p style={{ fontSize: 15, fontWeight: 500 }}>No subjects to revise</p>
          <p style={{ fontSize: 13 }}>Add subjects and topics first</p>
        </div>
      )}
    </div>
  )
}

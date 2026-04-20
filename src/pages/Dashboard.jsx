import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, RadialBarChart, RadialBar, Legend,
} from 'recharts'
import { motion } from 'framer-motion'
import { useProgress } from '../hooks/useProgress'
import { useTasks } from '../hooks/useTasks'
import { useSubjects } from '../hooks/useSubjects'

const card = {
  background: '#fff',
  borderRadius: 12,
  padding: '1.25rem',
  border: '1px solid #e2e8f0',
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { delay, duration: 0.3 } },
})

export default function Dashboard() {
  const { subjectProgress, overallProgress, taskCompletionRate, weeklyData } = useProgress()
  const { tasks, pending, overdue } = useTasks()
  const { subjects } = useSubjects()

  const stats = [
    { label: 'Total Subjects',  value: subjects.length,          color: '#6366f1', bg: '#eef2ff' },
    { label: 'Tasks Pending',   value: pending.length,           color: '#f59e0b', bg: '#fffbeb' },
    { label: 'Overdue Tasks',   value: overdue.length,           color: '#ef4444', bg: '#fef2f2' },
    { label: 'Completion Rate', value: `${taskCompletionRate}%`, color: '#10b981', bg: '#ecfdf5' },
  ]

  const revisionTopics = subjects.flatMap(s =>
    s.topics
      .filter(t => t.status === 'Needs Revision')
      .map(t => ({ name: t.name, subject: s.name, color: s.color }))
  )

  const radialData = subjectProgress.map(s => ({
    name: s.name,
    progress: s.progress,
    fill: s.color,
  }))

  return (
    <div style={{ maxWidth: 1080 }}>
      {/* Header */}
      <motion.div {...fadeUp(0)}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1e1b4b', marginBottom: 2, fontFamily: "'Space Grotesk', sans-serif" }}>
          Dashboard
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: '1.5rem' }}>
          {new Date().toLocaleDateString('en', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {stats.map((s, i) => (
          <motion.div key={s.label} style={{ ...card, borderTop: `3px solid ${s.color}` }} {...fadeUp(i * 0.07)}>
            <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {s.label}
            </p>
            <p style={{ fontSize: 30, fontWeight: 700, color: s.color, fontFamily: "'Space Grotesk', sans-serif" }}>
              {s.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Radial */}
        <motion.div style={card} {...fadeUp(0.28)}>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 12 }}>Subject Progress</p>
          <ResponsiveContainer width="100%" height={240}>
            <RadialBarChart
              cx="50%" cy="50%"
              innerRadius="20%" outerRadius="90%"
              data={radialData}
              startAngle={180} endAngle={-180}
            >
              <RadialBar minAngle={10} dataKey="progress" cornerRadius={6} background={{ fill: '#f1f5f9' }} />
              <Legend
                iconSize={8}
                formatter={(value, entry) => (
                  <span style={{ color: '#64748b', fontSize: 12 }}>
                    {entry.payload.name} — {entry.payload.progress}%
                  </span>
                )}
              />
              <Tooltip formatter={v => [`${v}%`, 'Progress']} />
            </RadialBarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar */}
        <motion.div style={card} {...fadeUp(0.35)}>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 12 }}>Weekly Productivity</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData} barSize={26}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="tasks" name="Tasks Done" radius={[6, 6, 0, 0]}>
                {weeklyData.map((_, i) => (
                  <Cell key={i} fill={i === weeklyData.length - 1 ? '#6366f1' : '#c7d2fe'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Needs Revision */}
      <motion.div style={card} {...fadeUp(0.42)}>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#1e293b', marginBottom: 12 }}>
          Topics Needing Revision
        </p>
        {revisionTopics.length === 0 ? (
          <p style={{ fontSize: 13, color: '#94a3b8' }}>No topics marked for revision. Great job!</p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {revisionTopics.map((t, i) => (
              <span key={i} style={{
                padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 500,
                background: '#fef3c7', color: '#92400e',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: t.color, display: 'inline-block',
                }} />
                {t.name}
                <span style={{ opacity: 0.6, fontSize: 10 }}>· {t.subject}</span>
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}

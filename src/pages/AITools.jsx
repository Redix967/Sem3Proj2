import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import ReactMarkdown from 'react-markdown'
import { aiService } from '../services/aiService'

const schema = yup.object({
  topic: yup.string().min(3, 'Enter at least 3 characters').required('Topic is required'),
})

export default function AITools() {
  const [mode, setMode]       = useState('summary')
  const [result, setResult]   = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async ({ topic }) => {
    setLoading(true)
    setResult('')
    try {
      const { data } = mode === 'summary'
        ? await aiService.getSummary(topic)
        : await aiService.getPracticeQuestions(topic)
      setResult(data)
      toast.success(mode === 'summary' ? 'Summary generated!' : 'Questions ready!')
    } catch {
      toast.error('AI request failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 8,
    border: '1.5px solid #e2e8f0', fontSize: 14, outline: 'none',
    fontFamily: 'inherit', background: '#fff',
  }

  return (
    <div style={{ maxWidth: 740 }}>
      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#1e1b4b', fontFamily: "'Space Grotesk', sans-serif" }}>
          AI Study Tools
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>
          Generate summaries or practice questions for any topic instantly
        </p>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '1.5rem' }}>
        {/* Mode Toggle */}
        <div style={{
          display: 'flex', background: '#f1f5f9', borderRadius: 10,
          padding: 4, marginBottom: '1.25rem', width: 'fit-content',
        }}>
          {[
            { id: 'summary',   icon: '✦', label: 'Summarize Topic' },
            { id: 'questions', icon: '?', label: 'Practice Questions' },
          ].map(m => (
            <button
              key={m.id} onClick={() => setMode(m.id)}
              style={{
                padding: '7px 16px', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 13, fontWeight: 500, fontFamily: 'inherit',
                background: mode === m.id ? '#6366f1' : 'transparent',
                color: mode === m.id ? '#fff' : '#64748b',
                transition: 'all 0.15s',
              }}
            >
              {m.icon} {m.label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <label style={{ fontSize: 13, color: '#64748b', fontWeight: 500, display: 'block', marginBottom: 6 }}>
            Topic name
          </label>
          <input
            {...register('topic')}
            placeholder="e.g. Thermodynamics, Recursion, The French Revolution…"
            style={{ ...inputStyle, borderColor: errors.topic ? '#ef4444' : '#e2e8f0' }}
          />
          {errors.topic && (
            <p style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{errors.topic.message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 12, padding: '10px 24px', borderRadius: 8, border: 'none',
              background: loading ? '#c7d2fe' : '#6366f1', color: '#fff',
              cursor: loading ? 'not-allowed' : 'pointer', fontSize: 14,
              fontWeight: 600, fontFamily: 'inherit', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: 8,
            }}
          >
            {loading && (
              <span style={{
                width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)',
                borderTopColor: '#fff', borderRadius: '50%',
                display: 'inline-block', animation: 'spin 0.8s linear infinite',
              }} />
            )}
            {loading
              ? 'Generating…'
              : mode === 'summary' ? '✦ Generate Summary' : '? Generate Questions'}
          </button>
        </form>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                marginTop: 24, padding: '1.25rem', borderRadius: 10,
                background: '#f8fafc', border: '1px solid #e2e8f0',
                fontSize: 14, lineHeight: 1.75, color: '#1e293b',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{
                  fontSize: 11, fontWeight: 600, color: '#6366f1',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}>
                  {mode === 'summary' ? '✦ AI Summary' : '? Practice Questions'}
                </span>
                <button
                  onClick={() => { navigator.clipboard.writeText(result); toast.success('Copied!') }}
                  style={{
                    padding: '3px 10px', borderRadius: 6, border: '1px solid #e2e8f0',
                    background: '#fff', cursor: 'pointer', fontSize: 12, color: '#64748b',
                  }}
                >
                  Copy
                </button>
              </div>
              <div style={{
                fontSize: 14, lineHeight: 1.8,
                '--md-headings': '#1e1b4b',
              }}>
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tips */}
      <div style={{ marginTop: 16, padding: '1rem 1.25rem', borderRadius: 10, background: '#eef2ff', border: '1px solid #c7d2fe' }}>
        <p style={{ fontSize: 12, color: '#4338ca', fontWeight: 500, marginBottom: 4 }}>💡 Pro Tips</p>
        <p style={{ fontSize: 12, color: '#6366f1', lineHeight: 1.6 }}>
          Be specific with your topic name for best results. Instead of "Physics", try "Newton's Laws of Motion".
          Use the Practice Questions mode before exams to test yourself.
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

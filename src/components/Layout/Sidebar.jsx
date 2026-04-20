import React from 'react'
import { NavLink } from 'react-router-dom'
import { useProgress } from '../../hooks/useProgress'

const NAV = [
  { to: '/dashboard', label: 'Dashboard',  icon: '⊞' },
  { to: '/subjects',  label: 'Subjects',   icon: '📚' },
  { to: '/tasks',     label: 'Tasks',       icon: '✓'  },
  { to: '/revision',  label: 'Revision',   icon: '↺'  },
  { to: '/ai-tools',  label: 'AI Tools',   icon: '✦'  },
]

export default function Sidebar() {
  const { overallProgress } = useProgress()

  return (
    <aside style={{
      width: 220,
      background: '#1e1b4b',
      color: '#e0e7ff',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      position: 'sticky',
      top: 0,
      height: '100vh',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: '2rem', paddingLeft: '0.25rem' }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#fff', fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.5px' }}>
          ✦ StudyAI
        </h1>
        <p style={{ fontSize: 11, color: '#7c7fad', marginTop: 3 }}>
          Your smart companion
        </p>
      </div>

      {/* Nav Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 12px',
              borderRadius: 8,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? '#fff' : '#a5b4fc',
              background: isActive ? 'rgba(99,102,241,0.4)' : 'transparent',
              transition: 'all 0.15s',
            })}
          >
            <span style={{ fontSize: 15, width: 20, textAlign: 'center' }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Progress Bar */}
      <div style={{ marginTop: 'auto', padding: '0 0.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: '#7c7fad' }}>Overall Progress</span>
          <span style={{ fontSize: 11, color: '#a5b4fc', fontWeight: 600 }}>{overallProgress}%</span>
        </div>
        <div style={{ background: '#312e81', borderRadius: 99, height: 5 }}>
          <div style={{
            width: `${overallProgress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #818cf8, #a78bfa)',
            borderRadius: 99,
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>
    </aside>
  )
}

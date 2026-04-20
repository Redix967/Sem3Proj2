import React, { createContext, useContext, useReducer, useEffect } from 'react'

const StudyContext = createContext(null)
const STORAGE_KEY = 'study_companion_state'

const initialState = {
  subjects: [
    {
      id: '1', name: 'Mathematics', color: '#6366f1',
      topics: [
        { id: 't1', name: 'Calculus', status: 'In Progress' },
        { id: 't2', name: 'Linear Algebra', status: 'Completed' },
        { id: 't3', name: 'Statistics', status: 'Not Started' },
      ],
    },
    {
      id: '2', name: 'Physics', color: '#10b981',
      topics: [
        { id: 't4', name: 'Mechanics', status: 'Completed' },
        { id: 't5', name: 'Thermodynamics', status: 'Needs Revision' },
      ],
    },
    {
      id: '3', name: 'Computer Science', color: '#f59e0b',
      topics: [
        { id: 't6', name: 'Algorithms', status: 'In Progress' },
        { id: 't7', name: 'Data Structures', status: 'Completed' },
        { id: 't8', name: 'Operating Systems', status: 'Not Started' },
      ],
    },
  ],
  tasks: [
    {
      id: 'task1', title: 'Solve 20 calculus problems', subjectId: '1',
      priority: 'High',
      dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      completed: false, createdAt: new Date().toISOString(),
    },
    {
      id: 'task2', title: 'Read Chapter 5 - Thermodynamics', subjectId: '2',
      priority: 'Medium',
      dueDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      completed: false, createdAt: new Date().toISOString(),
    },
    {
      id: 'task3', title: 'Implement a Binary Search Tree', subjectId: '3',
      priority: 'High',
      dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      completed: true, createdAt: new Date().toISOString(),
    },
    {
      id: 'task4', title: 'Revise Statistics formulas', subjectId: '1',
      priority: 'Low',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      completed: false, createdAt: new Date().toISOString(),
    },
  ],
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_SUBJECT':
      return { ...state, subjects: [...state.subjects, { ...action.payload, topics: [] }] }
    case 'UPDATE_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.map(s => s.id === action.payload.id ? { ...s, ...action.payload } : s),
      }
    case 'DELETE_SUBJECT':
      return {
        ...state,
        subjects: state.subjects.filter(s => s.id !== action.payload),
        tasks: state.tasks.filter(t => t.subjectId !== action.payload),
      }
    case 'ADD_TOPIC':
      return {
        ...state,
        subjects: state.subjects.map(s =>
          s.id === action.payload.subjectId
            ? { ...s, topics: [...s.topics, action.payload.topic] }
            : s
        ),
      }
    case 'UPDATE_TOPIC_STATUS':
      return {
        ...state,
        subjects: state.subjects.map(s =>
          s.id === action.payload.subjectId
            ? {
                ...s,
                topics: s.topics.map(t =>
                  t.id === action.payload.topicId ? { ...t, status: action.payload.status } : t
                ),
              }
            : s
        ),
      }
    case 'DELETE_TOPIC':
      return {
        ...state,
        subjects: state.subjects.map(s =>
          s.id === action.payload.subjectId
            ? { ...s, topics: s.topics.filter(t => t.id !== action.payload.topicId) }
            : s
        ),
      }
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t),
      }
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t),
      }
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }
    default:
      return state
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : initialState
  } catch {
    return initialState
  }
}

export function StudyProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  return (
    <StudyContext.Provider value={{ state, dispatch }}>
      {children}
    </StudyContext.Provider>
  )
}

export function useStudy() {
  const ctx = useContext(StudyContext)
  if (!ctx) throw new Error('useStudy must be used within a StudyProvider')
  return ctx
}

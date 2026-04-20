import { useStudy } from '../context/StudyContext'

export function useProgress() {
  const { state } = useStudy()

  const subjectProgress = state.subjects.map(subject => {
    const total = subject.topics.length
    if (total === 0) return { name: subject.name, color: subject.color, progress: 0 }
    const done = subject.topics.filter(t => t.status === 'Completed').length
    return {
      name: subject.name,
      color: subject.color,
      progress: Math.round((done / total) * 100),
    }
  })

  const overallProgress = subjectProgress.length
    ? Math.round(subjectProgress.reduce((acc, s) => acc + s.progress, 0) / subjectProgress.length)
    : 0

  const taskCompletionRate = state.tasks.length
    ? Math.round((state.tasks.filter(t => t.completed).length / state.tasks.length) * 100)
    : 0

  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const dayTasks = state.tasks.filter(t => {
      const created = new Date(t.createdAt)
      return created.toDateString() === d.toDateString()
    }).length
    const seed = [2, 5, 3, 7, 4, 6, 3][i]
    return {
      day: d.toLocaleDateString('en', { weekday: 'short' }),
      tasks: dayTasks + seed,
    }
  })

  return { subjectProgress, overallProgress, taskCompletionRate, weeklyData }
}

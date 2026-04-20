import { useStudy } from '../context/StudyContext'
import { v4 as uuid } from 'uuid'

export function useTasks() {
  const { state, dispatch } = useStudy()
  const today = new Date().toISOString().split('T')[0]

  const pending   = state.tasks.filter(t => !t.completed && t.dueDate >= today)
  const completed = state.tasks.filter(t => t.completed)
  const overdue   = state.tasks.filter(t => !t.completed && t.dueDate < today)

  const addTask = (data) =>
    dispatch({
      type: 'ADD_TASK',
      payload: { ...data, id: uuid(), createdAt: new Date().toISOString() },
    })

  const updateTask = (data) =>
    dispatch({ type: 'UPDATE_TASK', payload: data })

  const toggleTask = (id) =>
    dispatch({ type: 'TOGGLE_TASK', payload: id })

  const deleteTask = (id) =>
    dispatch({ type: 'DELETE_TASK', payload: id })

  return { tasks: state.tasks, pending, completed, overdue, addTask, updateTask, toggleTask, deleteTask }
}

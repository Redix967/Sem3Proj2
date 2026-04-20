import { useStudy } from '../context/StudyContext'
import { v4 as uuid } from 'uuid'

export function useSubjects() {
  const { state, dispatch } = useStudy()

  const addSubject = (data) =>
    dispatch({ type: 'ADD_SUBJECT', payload: { ...data, id: uuid() } })

  const updateSubject = (payload) =>
    dispatch({ type: 'UPDATE_SUBJECT', payload })

  const deleteSubject = (id) =>
    dispatch({ type: 'DELETE_SUBJECT', payload: id })

  const addTopic = (subjectId, name) =>
    dispatch({
      type: 'ADD_TOPIC',
      payload: { subjectId, topic: { id: uuid(), name, status: 'Not Started' } },
    })

  const updateTopicStatus = (subjectId, topicId, status) =>
    dispatch({ type: 'UPDATE_TOPIC_STATUS', payload: { subjectId, topicId, status } })

  const deleteTopic = (subjectId, topicId) =>
    dispatch({ type: 'DELETE_TOPIC', payload: { subjectId, topicId } })

  return {
    subjects: state.subjects,
    addSubject,
    updateSubject,
    deleteSubject,
    addTopic,
    updateTopicStatus,
    deleteTopic,
  }
}

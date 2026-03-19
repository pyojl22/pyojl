'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Task, TaskStatus } from '@/lib/types'

const COLLECTION = 'tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'asc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched: Task[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Task, 'id'>),
      }))
      setTasks(fetched)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const addTask = useCallback(async (task: Omit<Task, 'id' | 'status'>) => {
    await addDoc(collection(db, COLLECTION), {
      ...task,
      status: 'pending',
      createdAt: Date.now(),
    })
  }, [])

  const updateTaskStatus = useCallback(async (taskId: string, status: TaskStatus) => {
    await updateDoc(doc(db, COLLECTION, taskId), { status })
  }, [])

  const updateTaskDate = useCallback(async (taskId: string, newDate: string) => {
    await updateDoc(doc(db, COLLECTION, taskId), { date: newDate })
  }, [])

  const updateTaskImportant = useCallback(async (taskId: string, isImportant: boolean) => {
    await updateDoc(doc(db, COLLECTION, taskId), { isImportant })
  }, [])

  const updateTaskContent = useCallback(
    async (taskId: string, data: { title: string; description: string }) => {
      await updateDoc(doc(db, COLLECTION, taskId), {
        title: data.title,
        description: data.description,
      })
    },
    []
  )

  const getTasksByDate = useCallback(
    (date: string) => tasks.filter((task) => task.date === date),
    [tasks]
  )

  const getTodayTasks = useCallback(() => {
    const today = new Date()
    const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    return tasks.filter((task) => task.date === dateKey)
  }, [tasks])

  return {
    tasks,
    loading,
    addTask,
    updateTaskStatus,
    updateTaskDate,
    updateTaskImportant,
    updateTaskContent,
    getTasksByDate,
    getTodayTasks,
  }
}

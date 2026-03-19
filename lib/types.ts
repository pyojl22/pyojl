export type TaskStatus = 'pending' | 'completed' | 'cancelled'

export interface Task {
  id: string
  title: string
  description: string
  isImportant: boolean
  status: TaskStatus
  date: string // YYYY-MM-DD format
}

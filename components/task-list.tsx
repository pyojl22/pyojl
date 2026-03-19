'use client'

import { useState } from 'react'
import type { Task, TaskStatus } from '@/lib/types'
import { TaskItem } from './task-item'
import { AddTaskForm } from './add-task-form'
import { DatePickerModal } from './date-picker-modal'
import { formatDisplayDate } from '@/lib/calendar-utils'

interface TaskListProps {
  tasks: Task[]
  selectedDate: string
  onAddTask: (task: { title: string; description: string; isImportant: boolean; date: string }) => void
  onStatusChange: (taskId: string, status: TaskStatus) => void
  onDateChange: (taskId: string, newDate: string) => void
  onImportantChange: (taskId: string, isImportant: boolean) => void
  onContentChange: (taskId: string, data: { title: string; description: string }) => void
}

export function TaskList({
  tasks,
  selectedDate,
  onAddTask,
  onStatusChange,
  onDateChange,
  onImportantChange,
  onContentChange,
}: TaskListProps) {
  const [datePickerTaskId, setDatePickerTaskId] = useState<string | null>(null)

  const pendingTasks = tasks.filter((t) => t.status === 'pending')
  const completedTasks = tasks.filter((t) => t.status === 'completed')
  const cancelledTasks = tasks.filter((t) => t.status === 'cancelled')

  const handleDateChange = (newDate: string) => {
    if (datePickerTaskId) {
      onDateChange(datePickerTaskId, newDate)
      setDatePickerTaskId(null)
    }
  }

  return (
    <div className="bg-secondary/30 rounded-2xl p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          {formatDisplayDate(selectedDate)}
        </h3>
        <span className="text-sm text-muted-foreground">
          {pendingTasks.length}개의 할 일
        </span>
      </div>

      <div className="flex-1 overflow-auto space-y-3">
        {/* Pending Tasks */}
        {pendingTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={(status) => onStatusChange(task.id, status)}
            onDateChangeClick={() => setDatePickerTaskId(task.id)}
            onImportantChange={(isImportant) => onImportantChange(task.id, isImportant)}
            onContentChange={(data) => onContentChange(task.id, data)}
          />
        ))}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div className="pt-2">
            <p className="text-xs text-muted-foreground mb-2">완료됨</p>
            {completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusChange={(status) => onStatusChange(task.id, status)}
                onDateChangeClick={() => {}}
                onImportantChange={(isImportant) => onImportantChange(task.id, isImportant)}
                onContentChange={(data) => onContentChange(task.id, data)}
              />
            ))}
          </div>
        )}

        {/* Cancelled Tasks */}
        {cancelledTasks.length > 0 && (
          <div className="pt-2">
            <p className="text-xs text-muted-foreground mb-2">취소됨</p>
            {cancelledTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusChange={(status) => onStatusChange(task.id, status)}
                onDateChangeClick={() => {}}
                onImportantChange={(isImportant) => onImportantChange(task.id, isImportant)}
                onContentChange={(data) => onContentChange(task.id, data)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Task Form */}
      <div className="mt-4 pt-4 border-t border-border">
        <AddTaskForm onAdd={onAddTask} selectedDate={selectedDate} />
      </div>

      {/* Date Picker Modal */}
      <DatePickerModal
        isOpen={datePickerTaskId !== null}
        onClose={() => setDatePickerTaskId(null)}
        onSelectDate={handleDateChange}
        currentDate={selectedDate}
      />
    </div>
  )
}

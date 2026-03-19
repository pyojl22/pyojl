'use client'

import { getDaysInMonth, getFirstDayOfMonth, formatDateKey, isToday, WEEKDAYS } from '@/lib/calendar-utils'
import type { Task } from '@/lib/types'
import { cn } from '@/lib/utils'

interface CalendarGridProps {
  year: number
  month: number
  selectedDate: string | null
  onDateSelect: (date: string) => void
  tasks: Task[]
}

export function CalendarGrid({
  year,
  month,
  selectedDate,
  onDateSelect,
  tasks,
}: CalendarGridProps) {
  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const getTasksForDay = (day: number) => {
    const dateKey = formatDateKey(year, month, day)
    return tasks.filter((task) => task.date === dateKey)
  }

  const days = []

  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(
      <div
        key={`empty-${i}`}
        className="aspect-square p-1"
      />
    )
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = formatDateKey(year, month, day)
    const dayTasks = getTasksForDay(day)
    const isTodayDate = isToday(year, month, day)
    const isSelected = selectedDate === dateKey
    const hasImportantTask = dayTasks.some((t) => t.isImportant && t.status === 'pending')
    const hasPendingTasks = dayTasks.some((t) => t.status === 'pending')

    days.push(
      <button
        key={day}
        onClick={() => onDateSelect(dateKey)}
        className={cn(
          'aspect-square p-1 rounded-xl transition-all duration-200 flex flex-col items-center justify-start gap-0.5',
          'hover:ring-2 hover:ring-accent/50',
          isSelected && 'ring-2 ring-accent',
          isTodayDate ? 'bg-card text-card-foreground font-bold shadow-lg' : 'bg-secondary/50 text-foreground',
        )}
      >
        <span
          className={cn(
            'text-sm md:text-base w-7 h-7 flex items-center justify-center rounded-full',
            isTodayDate && 'bg-accent text-foreground'
          )}
        >
          {day}
        </span>
        {dayTasks.length > 0 && (
          <div className="flex gap-0.5 flex-wrap justify-center">
            {hasImportantTask && (
              <span className="w-1.5 h-1.5 rounded-sm bg-pink-400" />
            )}
            {hasPendingTasks && !hasImportantTask && (
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
            )}
          </div>
        )}
      </button>
    )
  }

  return (
    <div className="bg-secondary/30 rounded-2xl p-4">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {WEEKDAYS.map((day, idx) => (
          <div
            key={day}
            className={cn(
              'text-center text-xs font-medium py-2',
              idx === 0 && 'text-red-400',
              idx === 6 && 'text-blue-400',
              idx !== 0 && idx !== 6 && 'text-muted-foreground'
            )}
          >
            {day}
          </div>
        ))}
      </div>
      {/* Days grid */}
      <div className="grid grid-cols-7 gap-2">
        {days}
      </div>
    </div>
  )
}

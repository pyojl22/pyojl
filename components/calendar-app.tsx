'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CalendarGrid } from './calendar-grid'
import { TaskList } from './task-list'
import { TodaySummary } from './today-summary'
import { useTasks } from '@/hooks/use-tasks'
import { formatDateKey, MONTHS } from '@/lib/calendar-utils'

export function CalendarApp() {
  const today = new Date()
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string>(
    formatDateKey(today.getFullYear(), today.getMonth(), today.getDate())
  )

  const { tasks, loading, addTask, updateTaskStatus, updateTaskDate, updateTaskImportant, updateTaskContent, getTasksByDate, getTodayTasks } = useTasks()

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const goToToday = () => {
    const now = new Date()
    setCurrentYear(now.getFullYear())
    setCurrentMonth(now.getMonth())
    setSelectedDate(formatDateKey(now.getFullYear(), now.getMonth(), now.getDate()))
  }

  const todayTasks = getTodayTasks()
  const selectedTasks = getTasksByDate(selectedDate)

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-sm">데이터를 불러오는 중...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-foreground" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground">워크캘린더</h1>
          </div>
          <Button
            variant="outline"
            onClick={goToToday}
            className="text-sm border-border text-foreground hover:bg-secondary"
          >
            오늘
          </Button>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Today Summary (Mobile: Top) */}
          <div className="lg:order-1 order-1">
            <TodaySummary tasks={todayTasks} />
          </div>

          {/* Center: Calendar */}
          <div className="lg:order-2 order-2 lg:col-span-1">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={goToPreviousMonth}
                className="text-foreground hover:bg-secondary"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <h2 className="text-lg font-semibold text-foreground">
                {currentYear}년 {MONTHS[currentMonth]}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={goToNextMonth}
                className="text-foreground hover:bg-secondary"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <CalendarGrid
              year={currentYear}
              month={currentMonth}
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              tasks={tasks}
            />
          </div>

          {/* Right: Task List */}
          <div className="lg:order-3 order-3">
            <TaskList
              tasks={selectedTasks}
              selectedDate={selectedDate}
              onAddTask={addTask}
              onStatusChange={updateTaskStatus}
              onDateChange={updateTaskDate}
              onImportantChange={updateTaskImportant}
              onContentChange={updateTaskContent}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

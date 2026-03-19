'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getDaysInMonth, getFirstDayOfMonth, formatDateKey, WEEKDAYS, MONTHS } from '@/lib/calendar-utils'
import { cn } from '@/lib/utils'

interface DatePickerModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectDate: (date: string) => void
  currentDate: string
}

export function DatePickerModal({
  isOpen,
  onClose,
  onSelectDate,
  currentDate,
}: DatePickerModalProps) {
  const [year, setYear] = useState(() => {
    const [y] = currentDate.split('-').map(Number)
    return y
  })
  const [month, setMonth] = useState(() => {
    const [, m] = currentDate.split('-').map(Number)
    return m - 1
  })

  if (!isOpen) return null

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const goToPreviousMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  const goToNextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  const handleDateSelect = (day: number) => {
    const dateKey = formatDateKey(year, month, day)
    onSelectDate(dateKey)
    onClose()
  }

  const days = []

  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />)
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = formatDateKey(year, month, day)
    const isCurrentDate = dateKey === currentDate

    days.push(
      <button
        key={day}
        onClick={() => handleDateSelect(day)}
        disabled={isCurrentDate}
        className={cn(
          'aspect-square rounded-lg flex items-center justify-center text-sm transition-colors',
          isCurrentDate
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'hover:bg-accent hover:text-accent-foreground text-foreground'
        )}
      >
        {day}
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-popover rounded-2xl p-6 shadow-xl max-w-sm w-full border border-border">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="text-lg font-semibold text-popover-foreground mb-4">
          날짜변경
        </h3>

        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPreviousMonth}
            className="text-popover-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <span className="font-medium text-popover-foreground">
            {year}년 {MONTHS[month]}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNextMonth}
            className="text-popover-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {WEEKDAYS.map((day, idx) => (
            <div
              key={day}
              className={cn(
                'text-center text-xs font-medium py-1',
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
        <div className="grid grid-cols-7 gap-1">{days}</div>
      </div>
    </div>
  )
}

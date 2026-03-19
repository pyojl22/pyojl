'use client'

import type { Task } from '@/lib/types'
import { cn } from '@/lib/utils'

interface TodaySummaryProps {
  tasks: Task[]
}

export function TodaySummary({ tasks }: TodaySummaryProps) {
  const today = new Date()
  const formattedDate = `${today.getMonth() + 1}월 ${today.getDate()}일`
  const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']
  const dayOfWeek = dayNames[today.getDay()]

  const pendingTasks = tasks.filter((t) => t.status === 'pending')
  const importantTasks = pendingTasks.filter((t) => t.isImportant)

  return (
    <div className="bg-card rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground">{dayOfWeek}</p>
          <h2 className="text-2xl font-bold text-card-foreground">{formattedDate}</h2>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-card-foreground">{pendingTasks.length}</p>
          <p className="text-sm text-muted-foreground">할 일</p>
        </div>
      </div>

      {pendingTasks.length === 0 ? (
        <p className="text-muted-foreground text-center py-4">오늘은 할 일이 없습니다</p>
      ) : (
        <div className="space-y-2">
          {pendingTasks.slice(0, 3).map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-2 bg-secondary/30 rounded-lg px-3 py-2"
            >
              <span
                className={cn(
                  'w-2 h-2 rounded-sm flex-shrink-0',
                  task.isImportant ? 'bg-pink-400' : 'bg-gray-400'
                )}
              />
              <span className="text-sm text-card-foreground truncate">
                {task.description
                  ? `${task.title} (${task.description})`
                  : task.title}
              </span>
            </div>
          ))}
          {pendingTasks.length > 3 && (
            <p className="text-xs text-muted-foreground text-center">
              +{pendingTasks.length - 3}개 더 있습니다
            </p>
          )}
        </div>
      )}

      {importantTasks.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-xs text-pink-400">
            중요한 할 일 {importantTasks.length}개
          </p>
        </div>
      )}
    </div>
  )
}

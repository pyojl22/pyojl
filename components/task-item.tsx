'use client'

import { useState, useEffect } from 'react'
import { Check, X, Calendar, Pencil } from 'lucide-react'
import type { Task, TaskStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface TaskItemProps {
  task: Task
  onStatusChange: (status: TaskStatus) => void
  onDateChangeClick: () => void
  onImportantChange: (isImportant: boolean) => void
  onContentChange: (data: { title: string; description: string }) => void
}

export function TaskItem({ task, onStatusChange, onDateChangeClick, onImportantChange, onContentChange }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description ?? '')

  useEffect(() => {
    setEditTitle(task.title)
    setEditDescription(task.description ?? '')
  }, [task.id, task.title, task.description])

  const handleSave = () => {
    const title = editTitle.trim()
    if (title) {
      onContentChange({ title, description: editDescription.trim() })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDescription(task.description ?? '')
    setIsEditing(false)
  }

  return (
    <div
      className={cn(
        'bg-card rounded-xl p-4 shadow-sm',
        task.status !== 'pending' && 'opacity-50'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Important checkbox - same shape: gray (unchecked) / pink (checked) */}
        <div className="flex-shrink-0 pt-0.5">
          <Checkbox
            checked={task.isImportant}
            onCheckedChange={(checked) => onImportantChange(checked === true)}
            className="data-[state=unchecked]:bg-gray-200 data-[state=unchecked]:border-gray-400 data-[state=checked]:bg-pink-400 data-[state=checked]:border-pink-400"
            title="중요"
            aria-label="중요"
          />
        </div>

        {/* Content or Edit form */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="제목"
                className="font-medium"
                autoFocus
              />
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="설명 (선택)"
                className="text-sm min-h-16 resize-none"
              />
              <div className="flex gap-1 pt-1">
                <Button size="sm" variant="default" onClick={handleSave} className="h-8">
                  저장
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancel} className="h-8">
                  취소
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h4
                className={cn(
                  'font-medium text-card-foreground',
                  task.status === 'completed' && 'opacity-50',
                  task.status === 'cancelled' && 'line-through decoration-double opacity-50'
                )}
              >
                {task.title}
              </h4>
              {task.description && (
                <p
                  className={cn(
                    'text-sm text-muted-foreground mt-1',
                    task.status === 'completed' && 'opacity-50',
                    task.status === 'cancelled' && 'line-through decoration-double opacity-50'
                  )}
                >
                  {task.description}
                </p>
              )}
            </>
          )}
        </div>

        {/* Actions */}
        {task.status === 'pending' && !isEditing && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-card-foreground hover:text-amber-600 hover:bg-amber-100"
              onClick={() => setIsEditing(true)}
              title="수정"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-card-foreground hover:text-green-600 hover:bg-green-100"
              onClick={() => onStatusChange('completed')}
              title="완료"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-card-foreground hover:text-red-600 hover:bg-red-100"
              onClick={() => onStatusChange('cancelled')}
              title="일정취소"
            >
              <X className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-card-foreground hover:text-blue-600 hover:bg-blue-100"
              onClick={onDateChangeClick}
              title="날짜변경"
            >
              <Calendar className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

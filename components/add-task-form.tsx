'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface AddTaskFormProps {
  onAdd: (task: { title: string; description: string; isImportant: boolean; date: string }) => void
  selectedDate: string
}

export function AddTaskForm({ onAdd, selectedDate }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isImportant, setIsImportant] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onAdd({
      title: title.trim(),
      description: description.trim(),
      isImportant,
      date: selectedDate,
    })

    setTitle('')
    setDescription('')
    setIsImportant(false)
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-xl h-12"
      >
        <Plus className="h-5 w-5 mr-2" />
        할 일 추가
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl p-4 shadow-sm space-y-3">
      <Input
        placeholder="(제목) 할 일"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-card border-border text-card-foreground placeholder:text-muted-foreground"
        autoFocus
      />
      <Input
        placeholder="(선택) 세부 내용"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="bg-card border-border text-card-foreground placeholder:text-muted-foreground"
      />
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsImportant(!isImportant)}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
            isImportant
              ? 'bg-pink-100 text-pink-700'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          )}
        >
          <span
            className={cn(
              'w-3 h-3 rounded-sm',
              isImportant ? 'bg-pink-400' : 'bg-muted-foreground'
            )}
          />
          <span className="text-sm font-medium">중요</span>
        </button>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setIsOpen(false)
              setTitle('')
              setDescription('')
              setIsImportant(false)
            }}
            className="text-card-foreground"
          >
            일정
          </Button>
          <Button
            type="submit"
            disabled={!title.trim()}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            추가
          </Button>
        </div>
      </div>
    </form>
  )
}

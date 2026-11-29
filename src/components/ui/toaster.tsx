'use client'

import { ToastProvider, ToastViewport, Toast } from '@radix-ui/react-toast'
import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils-classes'

interface ToastItem {
  id: string
  title?: string
  description?: string
  action?: string
  className?: string
}

const toastQueue: ToastItem[] = []
let subscribers: ((toasts: ToastItem[]) => void)[] = []

export function toast(title?: string, options?: { description?: string; action?: string; className?: string }) {
  const id = Math.random().toString(36).substring(2, 15)
  const toastItem: ToastItem = { id, title, ...options }

  toastQueue.push(toastItem)
  subscribers.forEach((sub) => sub([...toastQueue]))

  setTimeout(() => {
    const idx = toastQueue.findIndex((t) => t.id === id)
    if (idx !== -1) {
      toastQueue.splice(idx, 1)
    }
    subscribers.forEach((sub) => sub([...toastQueue]))
  }, 5000)
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    subscribers.push(setToasts)
    return () => {
      subscribers = subscribers.filter((sub) => sub !== setToasts)
    }
  }, [])

  return (
    <ToastProvider>
      <ToastViewport className="fixed top-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-4">
        {toasts.map(({ id, title, description, action, className }) => (
          <Toast
            key={id}
            className={cn(
              'bg-background text-foreground shadow-lg ring-1 ring-border',
              className
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                {title && <div className="font-semibold">{title}</div>}
                {description && <div className="text-sm opacity-90">{description}</div>}
                {action && <div className="mt-1 text-sm">{action}</div>}
              </div>
              <button
                className="rounded-full p-1 text-muted-foreground hover:text-foreground"
                onClick={() => {
                  const idx = toastQueue.findIndex((t) => t.id === id)
                  if (idx !== -1) {
                    toastQueue.splice(idx, 1)
                    setToasts([...toastQueue])
                  }
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </Toast>
        ))}
      </ToastViewport>
    </ToastProvider>
  )
}
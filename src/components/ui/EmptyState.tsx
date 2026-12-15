import type { ComponentType, ReactNode } from 'react'
import { cn } from '#/lib/cn'

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-card bg-canvas-soft px-6 py-12 text-center',
        className,
      )}
    >
      {Icon && (
        <Icon className="mb-4 h-7 w-7 text-ink-faint" strokeWidth={1.5} />
      )}
      <h2 className="text-h3 text-ink">{title}</h2>
      {description && (
        <p className="mt-1.5 max-w-[17rem] text-body-sm text-ink-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

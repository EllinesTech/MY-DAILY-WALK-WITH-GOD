import type { ReactNode } from 'react'

interface Props {
  icon?: ReactNode
  heading: string
  message?: string
}

export function EmptyState({ icon, heading, message }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-16)',
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--font-size-sm)',
        textAlign: 'center',
      }}
    >
      {icon && (
        <span
          aria-hidden="true"
          style={{ color: 'var(--color-accent-gold)', opacity: 0.6 }}
        >
          {icon}
        </span>
      )}
      <p style={{ margin: 0, fontSize: 'var(--font-size-base)', color: 'var(--color-text-primary)', fontWeight: 600 }}>
        {heading}
      </p>
      {message && (
        <p style={{ margin: 0, lineHeight: 1.6 }}>{message}</p>
      )}
    </div>
  )
}

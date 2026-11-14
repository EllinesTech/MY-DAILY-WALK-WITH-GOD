import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  variant?: 'default' | 'gold-accent'
  className?: string
}

export function Card({ children, variant = 'default', className = '' }: Props) {
  return (
    <div
      className={`ui-card ui-card--${variant} ${className}`}
      style={{
        background: variant === 'gold-accent'
          ? 'linear-gradient(135deg, var(--color-bg-card) 0%, var(--color-bg-secondary) 100%)'
          : 'var(--color-bg-card)',
        border: variant === 'gold-accent'
          ? '1px solid var(--color-accent-gold)'
          : '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-5)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {children}
    </div>
  )
}

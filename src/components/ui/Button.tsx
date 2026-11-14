import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: ReactNode
}

const styles: Record<NonNullable<Props['variant']>, React.CSSProperties> = {
  primary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    border: 'none',
    background: 'linear-gradient(120deg, var(--color-accent-gold-light), var(--color-accent-gold))',
    color: '#211d17',
    padding: 'var(--space-3) var(--space-5)',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'filter var(--transition-fast)',
  },
  secondary: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    border: '1px solid var(--color-accent-gold)',
    background: 'transparent',
    color: 'var(--color-accent-gold)',
    padding: 'var(--space-3) var(--space-5)',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background var(--transition-fast), color var(--transition-fast)',
  },
  ghost: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    border: 'none',
    background: 'transparent',
    color: 'var(--color-text-secondary)',
    padding: 'var(--space-3) var(--space-5)',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background var(--transition-fast), color var(--transition-fast)',
  },
}

export function Button({ variant = 'primary', children, style, ...rest }: Props) {
  return (
    <button
      {...rest}
      style={{
        ...styles[variant],
        outline: 'none',
        ...style,
      }}
      onFocus={(e) => {
        e.currentTarget.style.outlineOffset = '2px'
        e.currentTarget.style.outline = '2px solid var(--color-focus)'
        rest.onFocus?.(e)
      }}
      onBlur={(e) => {
        e.currentTarget.style.outline = 'none'
        rest.onBlur?.(e)
      }}
    >
      {children}
    </button>
  )
}

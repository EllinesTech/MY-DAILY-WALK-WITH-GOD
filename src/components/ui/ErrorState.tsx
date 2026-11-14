interface Props {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message = 'Something went wrong.', onRetry }: Props) {
  return (
    <div
      role="alert"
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
      <span
        aria-hidden="true"
        style={{ fontSize: '2rem', color: '#c97070' }}
      >
        ✕
      </span>
      <p style={{ margin: 0, color: 'var(--color-text-primary)' }}>{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-2) var(--space-5)',
            color: 'var(--color-accent-gold)',
            fontSize: 'var(--font-size-sm)',
            cursor: 'pointer',
            transition: 'border-color var(--transition-fast)',
          }}
        >
          Try again
        </button>
      )}
    </div>
  )
}

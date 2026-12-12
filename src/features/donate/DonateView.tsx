import { useState } from 'react'
import { Building2, Check, Copy, ExternalLink, Heart, Smartphone } from 'lucide-react'

interface Props {
  t: Record<string, string>
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea')
      el.value = value
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      className="secondary-button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : `Copy ${label}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: '90px' }}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

export function DonateView({ t }: Props) {
  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowDonate ?? 'SUPPORT THIS MINISTRY'}</p>
      <h1>{t.donateHeading ?? 'Support the Walk'}</h1>

      <div className="panel" style={{ marginBottom: '1.5rem' }}>
        <p style={{ margin: 0, lineHeight: '1.7' }}>
          My Daily Walk with God was built from a personal journey of faith — a desire to help anyone,
          anywhere, grow closer to God. Every feature is free and always will be. If this website has
          blessed you, your donation helps keep it running and reach more people around the world.
        </p>
        <p style={{ margin: '0.75rem 0 0', fontWeight: 600 }}>
          — Elijah Mwangi M
        </p>
      </div>

      {/* Ko-fi */}
      <div className="panel" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Heart size={20} style={{ color: 'var(--accent, #e06c75)', flexShrink: 0 }} />
          <b style={{ fontSize: '1.05rem' }}>Ko-fi</b>
          <span
            className="muted"
            style={{ fontSize: '0.8rem', background: 'var(--surface-alt, rgba(128,128,128,0.12))', borderRadius: '4px', padding: '1px 7px' }}
          >
            {t.donateIntlCardPaypal ?? 'International — card or PayPal'}
          </span>
        </div>
        <p className="subtext" style={{ margin: '0 0 12px' }}>
          {t.donateKofiDesc ?? 'The easiest way to support — pay with a card or PayPal from anywhere in the world.'}
        </p>
        <a
          href="https://ko-fi.com/ellines"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
        >
          <Heart size={15} />
          {t.donateSupportOnKofi ?? 'Support on Ko-fi'}
          <ExternalLink size={13} />
        </a>
      </div>

      {/* PayPal */}
      <div className="panel" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>💳</span>
          <b style={{ fontSize: '1.05rem' }}>PayPal</b>
          <span
            className="muted"
            style={{ fontSize: '0.8rem', background: 'var(--surface-alt, rgba(128,128,128,0.12))', borderRadius: '4px', padding: '1px 7px' }}
          >
            {t.donateIntlPaypal ?? 'International — PayPal'}
          </span>
        </div>
        <p className="subtext" style={{ margin: '0 0 12px' }}>
          {t.donatePaypalDesc ?? 'International donors — send directly to this PayPal email'}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <code
            style={{
              fontSize: '1.05rem',
              fontWeight: 600,
              letterSpacing: '0.03em',
              background: 'var(--surface-alt, rgba(128,128,128,0.12))',
              borderRadius: '6px',
              padding: '4px 10px',
            }}
          >
            mwangimelijah@gmail.com
          </code>
          <CopyButton value="mwangimelijah@gmail.com" label="PayPal email" />
        </div>
      </div>

      {/* M-Pesa */}
      <div className="panel" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Smartphone size={20} style={{ flexShrink: 0 }} />
          <b style={{ fontSize: '1.05rem' }}>M-Pesa</b>
          <span
            className="muted"
            style={{ fontSize: '0.8rem', background: 'var(--surface-alt, rgba(128,128,128,0.12))', borderRadius: '4px', padding: '1px 7px' }}
          >
            {t.donateKenyaMpesa ?? 'Kenya — M-Pesa'}
          </span>
        </div>
        <p className="subtext" style={{ margin: '0 0 12px' }}>
          {t.donateMpesaDesc ?? 'Send M-Pesa directly to this number.'}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <code
            style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              letterSpacing: '0.03em',
              background: 'var(--surface-alt, rgba(128,128,128,0.12))',
              borderRadius: '6px',
              padding: '4px 10px',
            }}
          >
            +254 748 255 466
          </code>
          <CopyButton value="+254748255466" label="M-Pesa number" />
        </div>
      </div>

      {/* Equity Bank */}
      <div className="panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Building2 size={20} style={{ flexShrink: 0 }} />
          <b style={{ fontSize: '1.05rem' }}>Equity Bank</b>
          <span
            className="muted"
            style={{ fontSize: '0.8rem', background: 'var(--surface-alt, rgba(128,128,128,0.12))', borderRadius: '4px', padding: '1px 7px' }}
          >
            {t.donateKenyaEquity ?? 'Kenya — Equity Bank'}
          </span>
        </div>
        <p className="subtext" style={{ margin: '0 0 12px' }}>
          {t.donateEquityDesc ?? 'Pay via M-Pesa Paybill using the details below.'}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ minWidth: '100px', color: 'var(--muted, #888)', fontSize: '0.875rem' }}>
              {t.donatePaybill ?? 'Paybill'}
            </span>
            <code
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                background: 'var(--surface-alt, rgba(128,128,128,0.12))',
                borderRadius: '6px',
                padding: '4px 10px',
              }}
            >
              247247
            </code>
            <CopyButton value="247247" label="Paybill number" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ minWidth: '100px', color: 'var(--muted, #888)', fontSize: '0.875rem' }}>
              {t.donateAccountNumber ?? 'Account no.'}
            </span>
            <code
              style={{
                fontSize: '1.05rem',
                fontWeight: 600,
                letterSpacing: '0.03em',
                background: 'var(--surface-alt, rgba(128,128,128,0.12))',
                borderRadius: '6px',
                padding: '4px 10px',
              }}
            >
              802404
            </code>
            <CopyButton value="802404" label="Account number" />
          </div>
        </div>
      </div>
    </div>
  )
}

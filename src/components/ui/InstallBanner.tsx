import { useState } from 'react'
import { X, Download } from 'lucide-react'
import { usePWAInstall } from '../../hooks/usePWAInstall'
import logoEmblem from '../../assets/logo-emblem.png'

import { STORAGE_KEYS } from '../../storage'
const DISMISSED_KEY = STORAGE_KEYS.installBannerDismissed

function isIOS(): boolean {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) && !(window as Window & { MSStream?: unknown }).MSStream
}

interface Props {
  t: Record<string, string>
}

export function InstallBanner({ t }: Props) {
  const { canInstall, promptInstall, isInstalled } = usePWAInstall()
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED_KEY) === '1'
    } catch {
      return false
    }
  })

  const ios = isIOS()
  const showIOS = ios && !isInstalled && !dismissed
  const showAndroid = canInstall && !isInstalled && !dismissed

  if (!showIOS && !showAndroid) return null

  function dismiss() {
    try {
      localStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Storage unavailable — banner hides for this session only.
    }
    setDismissed(true)
  }

  return (
    <div className="install-banner" role="banner" aria-label={t.installBannerLabel ?? 'Install app'}>
      <img src={logoEmblem} alt="" className="install-banner-icon" />
      <div className="install-banner-text">
        <strong className="install-banner-heading">{t.installBannerTitle ?? 'Install Ellines Bible'}</strong>
        {showIOS ? (
          <span className="install-banner-sub">
            {t.installBannerIos ?? 'Tap the Share button, then "Add to Home Screen"'}
          </span>
        ) : (
          <span className="install-banner-sub">
            {t.installBannerAndroid ?? 'Add to your home screen for the best experience'}
          </span>
        )}
      </div>
      {showAndroid && (
        <button
          className="install-banner-btn"
          onClick={promptInstall}
        >
          <Download size={14} />
          {t.installBannerInstall ?? 'Install'}
        </button>
      )}
      <button
        className="install-banner-dismiss"
        onClick={dismiss}
        aria-label={t.installBannerDismiss ?? 'Dismiss install banner'}
      >
        <X size={16} />
      </button>
    </div>
  )
}

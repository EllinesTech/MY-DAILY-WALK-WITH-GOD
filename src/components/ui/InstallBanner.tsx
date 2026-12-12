import { useState } from 'react'
import { X, Download } from 'lucide-react'
import { usePWAInstall } from '../../hooks/usePWAInstall'
import logoEmblem from '../../assets/logo-emblem.png'

const DISMISSED_KEY = 'pwa-install-dismissed'

function isIOS(): boolean {
  return /iPhone|iPad|iPod/.test(navigator.userAgent) && !(window as Window & { MSStream?: unknown }).MSStream
}

export function InstallBanner() {
  const { canInstall, promptInstall, isInstalled } = usePWAInstall()
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem(DISMISSED_KEY) === '1'
  )

  const ios = isIOS()
  const showIOS = ios && !isInstalled && !dismissed
  const showAndroid = canInstall && !isInstalled && !dismissed

  if (!showIOS && !showAndroid) return null

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, '1')
    setDismissed(true)
  }

  return (
    <div className="install-banner" role="banner" aria-label="Install app">
      <img src={logoEmblem} alt="Daily Walk" className="install-banner-icon" />
      <div className="install-banner-text">
        <strong className="install-banner-heading">Install Daily Walk</strong>
        {showIOS ? (
          <span className="install-banner-sub">
            Tap the Share button, then &ldquo;Add to Home Screen&rdquo;
          </span>
        ) : (
          <span className="install-banner-sub">
            Add to your home screen for the best experience
          </span>
        )}
      </div>
      {showAndroid && (
        <button
          className="install-banner-btn"
          onClick={promptInstall}
          aria-label="Install"
        >
          <Download size={14} />
          Install
        </button>
      )}
      <button
        className="install-banner-dismiss"
        onClick={dismiss}
        aria-label="Dismiss install banner"
      >
        <X size={16} />
      </button>
    </div>
  )
}

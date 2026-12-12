import type { ReactNode } from 'react'
import wordmarkSrc from '../../assets/logo-wordmark.png'

interface Props {
  dark: boolean
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  sidebar: ReactNode
  header: ReactNode
  banner?: ReactNode
  children: ReactNode
  t: Record<string, string>
}

export function AppShell({ dark, mobileOpen, setMobileOpen, sidebar, header, banner, children, t }: Props) {
  return (
    <div className={dark ? 'app-shell dark' : 'app-shell light'}>
      <div className="app-body">
        {sidebar}

        {mobileOpen && (
          <button className="scrim" onClick={() => setMobileOpen(false)} aria-label={t.closeMenu ?? 'Close navigation'} />
        )}

        <main className="main-area">
          {banner}
          {header}
          <div className="quiet-place-banner" aria-label={t.quietBannerAria ?? 'Welcome banner'}>
            <span className="quiet-place-title">{t.quietPlaceTitle ?? 'Your quiet place'}</span>
            <span className="quiet-place-sub">{t.quietPlaceSub ?? 'A moment with God'}</span>
          </div>
          {children}
          <footer className="footer">
            <div className="footer-row">
              <img src={wordmarkSrc} alt="My Daily Walk With God" className="footer-wordmark" />
              <span className="footer-tagline">{t.footerTagline ?? 'Read His Word · Sing His Praise · Pray Without Ceasing · Grow Every Day'}</span>
              <span className="footer-credit">{t.footerCredit ?? 'Built by'} <a href="https://tech.ellines.co.ke" target="_blank" rel="noopener noreferrer">Ellines Tech</a></span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}

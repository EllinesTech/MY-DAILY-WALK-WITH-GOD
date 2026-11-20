import type { ReactNode } from 'react'
import wordmarkSrc from '../../assets/logo-wordmark.png'
import { DailyVerse } from './DailyVerse'

interface Props {
  dark: boolean
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  sidebar: ReactNode
  header: ReactNode
  children: ReactNode
}

export function AppShell({ dark, mobileOpen, setMobileOpen, sidebar, header, children }: Props) {
  return (
    <div className={dark ? 'app-shell dark' : 'app-shell light'}>
      <div className="app-body">
        {sidebar}

        {mobileOpen && (
          <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />
        )}

        <main className="main-area">
          {header}
          {children}
          <footer className="footer">
            <div className="footer-verse-line"><DailyVerse /></div>
            <div className="footer-row">
              <img src={wordmarkSrc} alt="My Daily Walk With God" className="footer-wordmark" />
              <span className="footer-sep">·</span>
              <span className="footer-tagline">Read His Word · Sing His Praise · Pray Without Ceasing · Grow Every Day</span>
              <span className="footer-sep">·</span>
              <span className="footer-credit">Built by <a href="https://tech.ellines.co.ke" target="_blank" rel="noopener noreferrer">Ellines Tech</a></span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}

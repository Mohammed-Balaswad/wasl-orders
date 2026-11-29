import type { ReactNode } from 'react'
import './Layout.css'

interface LayoutProps {
  header: ReactNode
  children: ReactNode
  hasDock?: boolean
}

export function Layout({ header, children, hasDock = true }: LayoutProps) {
  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        انتقل إلى المحتوى
      </a>
      {header}
      <main className={hasDock ? 'page page--dock' : 'page'} id="main">
        {children}
      </main>
    </div>
  )
}

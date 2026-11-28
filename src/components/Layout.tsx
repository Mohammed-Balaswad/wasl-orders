import type { ReactNode } from 'react'
import './Layout.css'

interface LayoutProps {
  header: ReactNode
  children: ReactNode
}

export function Layout({ header, children }: LayoutProps) {
  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        انتقل إلى المحتوى
      </a>
      {header}
      <main className="page" id="main">
        {children}
      </main>
    </div>
  )
}

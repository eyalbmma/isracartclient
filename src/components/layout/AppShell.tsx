import { ReactNode } from 'react'
import { Header } from './Header'

export function AppShell(props: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100dvh', display: 'grid', gridTemplateRows: 'auto 1fr' }}>
      <Header />
      <main style={{ maxWidth: 980, margin: '0 auto', padding: '16px' }}>{props.children}</main>
    </div>
  )
}



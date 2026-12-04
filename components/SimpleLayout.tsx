import type { ReactNode } from 'react'
import { Container } from '@/components/Container'

type SimpleLayoutProps = {
  /** Mono label above the title, e.g. the section name. */
  eyebrow?: string
  title: string
  intro?: string
  children: ReactNode
}

export function SimpleLayout({
  eyebrow,
  title,
  intro,
  children,
}: SimpleLayoutProps) {
  return (
    <Container className="mt-12 sm:mt-20">
      <header className="max-w-3xl">
        {eyebrow ? <p className="text-label text-ink-3">{eyebrow}</p> : null}
        <h1 className="text-display mt-3 text-ink">{title}</h1>
        {intro ? (
          <p className="mt-6 text-[17px] leading-relaxed text-ink-2">{intro}</p>
        ) : null}
      </header>
      <div className="mt-12 sm:mt-16">{children}</div>
    </Container>
  )
}

import Link from 'next/link'
import { Container } from '@/components/Container'

const FOOTER_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  { href: '/uses', label: 'Uses' },
] as const

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-line bg-paper-2">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <ul className="flex gap-6 text-label">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink underline decoration-tangerine decoration-2 underline-offset-4 hover:decoration-[3px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-ink-3">
            &copy; {new Date().getFullYear()} Mitch Vostrez. All rights
            reserved. For now
          </p>
        </div>
      </Container>
    </footer>
  )
}

'use client'
import {
  Popover,
  PopoverBackdrop,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import avatarImage from '@/images/avatar.jpg'

const NAV_ITEMS = [
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  { href: '/uses', label: 'Uses' },
] as const

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="voz.dev home"
      className="flex items-center gap-3 rounded-md text-[22px] font-extrabold tracking-[-0.03em] text-ink no-underline"
    >
      <Image
        src={avatarImage}
        alt=""
        sizes="2.5rem"
        className="h-10 w-10 rounded-md border-2 border-line bg-lemon object-cover shadow-sm"
        priority
      />
      <span>voz.dev</span>
    </Link>
  )
}

function DesktopNavigation() {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Button
              href={item.href}
              variant="ghost"
              size="sm"
              aria-current={isActive(pathname, item.href) ? 'page' : undefined}
            >
              {item.label}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function MobileNavigation() {
  const pathname = usePathname()
  return (
    <Popover className="md:hidden">
      <PopoverButton className="vz-btn vz-btn-default vz-btn-sm">
        <Menu className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        Menu
      </PopoverButton>
      <PopoverBackdrop className="fixed inset-0 z-50 bg-ink/40" />
      <PopoverPanel
        focus
        className="vz-panel vz-tone-lemon fixed inset-x-4 top-4 z-50 shadow-xl"
      >
        <div className="vz-panel-bar">
          <span className="vz-panel-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="vz-panel-title text-label">Navigation</span>
          <PopoverButton
            aria-label="Close menu"
            className="vz-btn vz-btn-ghost vz-btn-sm vz-btn-icon -mr-2"
          >
            <X className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </PopoverButton>
        </div>
        <nav aria-label="Main" className="vz-panel-body">
          <ul className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <PopoverButton
                  as={Link}
                  href={item.href}
                  aria-current={
                    isActive(pathname, item.href) ? 'page' : undefined
                  }
                  className="vz-btn vz-btn-ghost w-full justify-start"
                >
                  {item.label}
                </PopoverButton>
              </li>
            ))}
          </ul>
        </nav>
      </PopoverPanel>
    </Popover>
  )
}

function ModeToggle() {
  function disableTransitionsTemporarily() {
    document.documentElement.classList.add('[&_*]:transition-none!')
    window.setTimeout(() => {
      document.documentElement.classList.remove('[&_*]:transition-none!')
    }, 0)
  }

  function toggleMode() {
    disableTransitionsTemporarily()

    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const isSystemDarkMode = darkModeMediaQuery.matches
    const isDarkMode = document.documentElement.classList.toggle('dark')

    if (isDarkMode === isSystemDarkMode) {
      delete window.localStorage.isDarkMode
    } else {
      window.localStorage.isDarkMode = isDarkMode
    }
  }

  return (
    <Button icon size="sm" aria-label="Toggle dark mode" onClick={toggleMode}>
      <Sun
        className="h-4 w-4 dark:hidden"
        strokeWidth={2.5}
        aria-hidden="true"
      />
      <Moon
        className="hidden h-4 w-4 dark:block"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    </Button>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Wordmark />
          <div className="flex items-center gap-2">
            <DesktopNavigation />
            <MobileNavigation />
            <ModeToggle />
          </div>
        </div>
      </Container>
    </header>
  )
}

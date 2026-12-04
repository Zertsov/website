'use client'
import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { Panel } from '@/components/Panel'
import { readingLineY } from '@/components/readingLine'
import type { Tone } from '@/components/tone'

type Heading = { id: string; text: string; level: 2 | 3 }

/** Show h3s too while the list stays short; long glossaries list only h2s. */
const MAX_ENTRIES_WITH_H3 = 15
/** Fewer entries than this and the article is short enough to skim. */
const MIN_ENTRIES = 3
function collectHeadings(root: HTMLElement): Heading[] {
  const all = Array.from(
    root.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]')
  ).map((el) => ({
    id: el.id,
    text: el.textContent ?? '',
    level: el.tagName === 'H2' ? (2 as const) : (3 as const),
  }))
  if (all.length <= MAX_ENTRIES_WITH_H3) return all
  const h2s = all.filter((h) => h.level === 2)
  return h2s.length >= MIN_ENTRIES ? h2s : all
}

type TableOfContentsProps = {
  /** id of the element that holds the article body. */
  contentId: string
  /** The article's tone, for the panel's title bar and the current marker. */
  tone: Tone
  className?: string
}

/**
 * "On this page" list in the page margin beside the article card. Reads the
 * article's headings from the DOM (rehype-slug gives them ids at build time)
 * and marks the section in view.
 */
export function TableOfContents({
  contentId,
  tone,
  className,
}: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const root = document.getElementById(contentId)
    if (!root) return
    const found = collectHeadings(root)
    setHeadings(found)
    const elements = found
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null)

    let frame = 0
    const update = () => {
      frame = 0
      // A heading is current once it scrolls above the reading line.
      const line = readingLineY()
      let current: string | null = elements[0]?.id ?? null
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id
        else break
      }
      // The last sections can be too short to reach the line: at the bottom
      // of the page, the last heading is the current one.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom && elements.length > 0)
        current = elements.at(-1)?.id ?? current
      setActiveId(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [contentId])

  if (headings.length < MIN_ENTRIES) return null

  return (
    <nav aria-label="On this page" className={clsx('vz-toc', className)}>
      <Panel tone={tone} title="On this page">
        <ol className="space-y-1">
          {headings.map((h) => (
            <li key={h.id} className={clsx(h.level === 3 && 'pl-3')}>
              <a
                href={`#${h.id}`}
                aria-current={activeId === h.id ? 'location' : undefined}
                className="vz-toc-link"
              >
                {h.text}
              </a>
            </li>
          ))}
        </ol>
      </Panel>
    </nav>
  )
}

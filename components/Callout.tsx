import clsx from 'clsx'
import type { ReactNode } from 'react'
import { type Tone, toneClass } from '@/components/tone'

type CalloutKind = 'note' | 'tip' | 'warning' | 'idea'

type CalloutProps = {
  /** Sets the default title and the colour of the title bar. */
  kind?: CalloutKind
  title?: string
  children: ReactNode
}

const KINDS: Record<CalloutKind, { title: string; tone: Tone }> = {
  note: { title: 'Note', tone: 'sky' },
  tip: { title: 'Tip', tone: 'mint' },
  warning: { title: 'Warning', tone: 'tangerine' },
  idea: { title: 'Idea', tone: 'lemon' },
}

/** An aside in an article. In MDX: `<Callout kind="tip">…</Callout>`. */
export function Callout({ kind = 'note', title, children }: CalloutProps) {
  const { title: defaultTitle, tone } = KINDS[kind]
  return (
    <aside
      className={clsx(
        'my-6 overflow-hidden rounded-lg border-2 border-line bg-surface',
        toneClass(tone)
      )}
    >
      <div className="text-label border-b-2 border-line bg-(--tone) px-4 py-2 text-(--on-accent)">
        {title ?? defaultTitle}
      </div>
      <div className="px-4 text-[15px] *:my-3">{children}</div>
    </aside>
  )
}

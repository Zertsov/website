import clsx from 'clsx'
import type { ComponentProps, ReactNode } from 'react'
import { type Tone, toneClass } from '@/components/tone'

type PanelProps = {
  /** Fills the title bar. Without a tone the bar is `paper-2`. */
  tone?: Tone
  /** Mono uppercase text in the title bar. */
  title?: ReactNode
  /** Heading level for the title, when the title names a section. */
  titleAs?: 'h2' | 'h3' | 'span'
  bodyClassName?: string
  children: ReactNode
} & Omit<ComponentProps<'section'>, 'title'>

/** A framed window with a title bar. */
export function Panel({
  tone,
  title,
  titleAs: Title = 'span',
  className,
  bodyClassName,
  children,
  ...props
}: PanelProps) {
  return (
    <section
      {...props}
      className={clsx('vz-panel', toneClass(tone), className)}
    >
      <div className="vz-panel-bar">
        <span className="vz-panel-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title ? (
          <Title className="vz-panel-title text-label m-0">{title}</Title>
        ) : null}
      </div>
      <div className={clsx('vz-panel-body', bodyClassName)}>{children}</div>
    </section>
  )
}

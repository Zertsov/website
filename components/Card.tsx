import clsx from 'clsx'
import Link from 'next/link'
import type { ElementType, ReactNode } from 'react'
import { type Tone, toneClass } from '@/components/tone'

type CardProps = {
  /** Colour of the band on top. */
  tone?: Tone
  /** Mono uppercase line above the title, e.g. a date. */
  eyebrow?: ReactNode
  title: ReactNode
  /** Heading level for the title. */
  titleAs?: ElementType
  /** Makes the whole card a link that lifts on hover and presses on click. */
  href?: string
  /** Opens the link in a new tab. */
  external?: boolean
  /** Chips or a call to action, under the text. */
  footer?: ReactNode
  /** The element for the card itself, e.g. `article` or `li`. */
  as?: ElementType
  className?: string
  children?: ReactNode
}

export function Card({
  tone,
  eyebrow,
  title,
  titleAs: Title = 'h3',
  href,
  external = false,
  footer,
  as: Component = 'div',
  className,
  children,
}: CardProps) {
  return (
    <Component className={clsx('vz-card', toneClass(tone), className)}>
      <div className="vz-card-band" aria-hidden="true" />
      <div className="vz-card-body">
        <Title className="text-title m-0">
          {href ? (
            <Link
              href={href}
              className="vz-card-link"
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </Title>
        {eyebrow ? (
          <div className="vz-card-eyebrow text-label order-first">
            {eyebrow}
          </div>
        ) : null}
        {children ? <div className="vz-card-text">{children}</div> : null}
        {footer ? <div className="vz-card-footer">{footer}</div> : null}
      </div>
    </Component>
  )
}

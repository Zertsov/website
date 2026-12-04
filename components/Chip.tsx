import clsx from 'clsx'
import type { ComponentProps, ReactNode } from 'react'
import { type Tone, toneClass } from '@/components/tone'

type ChipProps = {
  tone?: Tone
  className?: string
  children: ReactNode
} & (
  | { pressed?: undefined; onClick?: undefined }
  | ({ pressed: boolean } & Omit<ComponentProps<'button'>, 'children'>)
)

/** A topic or status tag. With `pressed` it is a filter toggle button. */
export function Chip({ tone, className, children, ...props }: ChipProps) {
  const classes = clsx('vz-chip', toneClass(tone), className)

  if (props.pressed === undefined) {
    return <span className={classes}>{children}</span>
  }

  const { pressed, ...buttonProps } = props
  return (
    <button
      type="button"
      aria-pressed={pressed}
      {...buttonProps}
      className={classes}
    >
      {children}
    </button>
  )
}

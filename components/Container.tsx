import clsx from 'clsx'
import type { ComponentProps } from 'react'

/** Centres page content with the site's side padding and max width. */
export function Container({
  className,
  children,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={clsx('mx-auto w-full max-w-5xl px-4 sm:px-8', className)}
      {...props}
    >
      {children}
    </div>
  )
}

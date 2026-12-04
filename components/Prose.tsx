import clsx from 'clsx'
import type { ComponentProps } from 'react'

export function Prose({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={clsx(className, 'prose')} />
}

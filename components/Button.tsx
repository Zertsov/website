import clsx from 'clsx'
import Link from 'next/link'
import type { ComponentProps } from 'react'
import { type Tone, toneClass } from '@/components/tone'

type ButtonStyleProps = {
  /** `primary` fills with the tone (default brand). Use one per view. */
  variant?: 'default' | 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  tone?: Tone
  /** Square button for a single icon. Give it an `aria-label`. */
  icon?: boolean
}

type ButtonProps = ButtonStyleProps &
  (
    | ({ href: string } & Omit<ComponentProps<typeof Link>, 'href'>)
    | ({ href?: undefined } & ComponentProps<'button'>)
  )

export function Button({
  variant = 'default',
  size = 'md',
  tone,
  icon = false,
  className,
  ...props
}: ButtonProps) {
  const classes = clsx(
    'vz-btn',
    `vz-btn-${variant}`,
    size !== 'md' && `vz-btn-${size}`,
    icon && 'vz-btn-icon',
    toneClass(tone),
    className
  )

  if (props.href !== undefined) {
    return <Link {...props} className={classes} />
  }

  const { type = 'button', ...buttonProps } = props
  return <button type={type} {...buttonProps} className={classes} />
}

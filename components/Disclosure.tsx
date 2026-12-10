import type { ReactNode } from 'react'

type DisclosureProps = {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

/** A collapsed aside for detail most readers can skip. */
export function Disclosure({ title, children, defaultOpen }: DisclosureProps) {
  return (
    <details
      className="group my-6 rounded-lg border-2 border-line bg-surface"
      open={defaultOpen}
    >
      <summary className="text-label flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-ink [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="text-base leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
        >
          +
        </span>
      </summary>
      <div className="border-t-2 border-line px-4 text-[15px] *:my-3">
        {children}
      </div>
    </details>
  )
}

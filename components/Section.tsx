import { type ReactNode, useId } from 'react'

type SectionProps = {
  title: string
  children: ReactNode
}

export function Section({ title, children }: SectionProps) {
  const id = useId()

  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-1 items-baseline gap-y-6 md:grid-cols-4 md:gap-x-8"
    >
      <h2 id={id} className="text-label text-ink-3">
        {title}
      </h2>
      <div className="md:col-span-3">{children}</div>
    </section>
  )
}

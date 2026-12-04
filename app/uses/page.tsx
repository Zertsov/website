import type { Metadata } from 'next'
import type { ComponentProps } from 'react'

import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

type ToolsSectionProps = {
  children: React.ReactNode
} & ComponentProps<typeof Section>

function ToolsSection({ children, ...props }: ToolsSectionProps) {
  return (
    <Section {...props}>
      <ul className="grid gap-6">{children}</ul>
    </Section>
  )
}

type ToolProps = {
  title: string
  href?: string
  children: React.ReactNode
}

function Tool({ title, href, children }: ToolProps) {
  return (
    <Card as="li" tone="mint" title={title} href={href} external>
      {children}
    </Card>
  )
}

export const metadata: Metadata = {
  title: 'Uses - Mitch Vostrez',
  description: 'Software I use, gadgets I love, and other things I recommend.',
}

export default function Uses() {
  return (
    <SimpleLayout eyebrow="Uses" title="Stuff I use">
      <div className="space-y-16">
        <ToolsSection title="Workstation">
          <Tool title="MacBook Pro">
            I&apos;ve always used Macs for work, and that hasn&apos;t changed.
          </Tool>
          <Tool title="Apple Magic Trackpad">
            Almost everything Apple makes has great quality, with the exception
            of Magic Mouse. I hate trying to use gestures and the right-click on
            them is horrible, so the Magic Trackpad is leaps and bounds better
            in my opinion.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Development tools">
          <Tool title="Neovim" href="https://neovim.io">
            The editor I use the most by far. I spent years using vim bindings
            inside other editors, and at some point I dropped the other editors.
            I haven&apos;t opened VS Code or Cursor in ages.
          </Tool>
          <Tool title="Herdr" href="https://herdr.dev">
            Herdr has fully replaced iTerm2 for me. It&apos;s where my terminals
            and coding agents live. I&apos;ve customized it a fair bit: a
            sidebar that groups tabs by space with their git and PR state, an
            inbox for agents that need me, a PRs panel, and tmux-style keys.{' '}
            <a
              href="https://github.com/Zertsov/herdr-mods"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 font-semibold text-ink underline decoration-tangerine decoration-[3px] underline-offset-[3px]"
            >
              My Herdr mods are on GitHub
            </a>
            .
          </Tool>
          <Tool title="Arc Browser">
            I tend to have issues with very distracting tools, so the ability to
            minimize noise in my browser is a huge feature I didn&apos;t know I
            wanted until I started using Arc.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}

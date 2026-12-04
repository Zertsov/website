import clsx from 'clsx'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ComponentProps } from 'react'

import { Container } from '@/components/Container'
import { Panel } from '@/components/Panel'
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '@/components/SocialIcons'
import portraitImage from '@/images/photos/bucket.jpg'

type SocialLinkProps = {
  className?: string
  href: string
  children: React.ReactNode
  icon: React.ComponentType<ComponentProps<'svg'>>
}

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: SocialLinkProps) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="vz-btn vz-btn-ghost w-full justify-start"
      >
        <Icon className="h-5 w-5 flex-none fill-current" />
        <span className="ml-2">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <title>Mail icon</title>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function Introduction() {
  const work = 'Clerk'
  const project = 'AI enablement tools'

  return (
    <div className="lg:order-first lg:row-span-2">
      <p className="text-label text-ink-3">About</p>
      <h1 className="text-display mt-3 text-ink">Hey, I&apos;m Mitch</h1>
      <div className="mt-6 space-y-6 text-[17px] leading-relaxed text-ink-2">
        <p>
          I&apos;ve been getting in trouble with computers since I was a kid,
          from breaking my dad&apos;s old Gateway tower at the office trying to
          play my Power Rangers CD when I was 5, to causing scheduled shutdowns
          of computers throughout my high school network to give my friends
          extra time to study for exams.
        </p>
        <p>
          I&apos;ve spent my career primarily writing Go services and tooling
          related to infrastructure, security, and reliability. I worked at a
          couple of large businesses, not only learning how to build services
          and tools, but how to build them in a way that{' '}
          <span className="italic">scales</span> to the needs of businesses of
          their size. I&apos;m now using those same skills to help {work} build
          out {project}.
        </p>
      </div>
    </div>
  )
}

function SocialLinks() {
  return (
    <div className="lg:pl-20">
      <Panel title="Elsewhere" titleAs="h2" tone="bubblegum">
        <ul className="grid gap-1">
          <SocialLink href="https://twitter.com/voz_dev" icon={TwitterIcon}>
            Follow on Twitter
          </SocialLink>
          <SocialLink href="https://github.com/Zertsov" icon={GitHubIcon}>
            Follow on GitHub
          </SocialLink>
          <SocialLink
            href="https://www.linkedin.com/in/mitch-vostrez/"
            icon={LinkedInIcon}
          >
            Follow on LinkedIn
          </SocialLink>
          <SocialLink
            href="mailto:mitch@voz.dev"
            icon={MailIcon}
            className="mt-2 border-t-2 border-line pt-3"
          >
            mitch@voz.dev
          </SocialLink>
        </ul>
      </Panel>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'About - Mitch Vostrez',
  description: "I'm Mitch Vostrez, a software engineer at Clerk.",
}

export default function About() {
  return (
    <Container className="mt-12 sm:mt-20">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-2 rounded-lg border-2 border-line bg-paper-2 object-cover shadow-lg"
            />
          </div>
        </div>
        <Introduction />
        <SocialLinks />
      </div>
    </Container>
  )
}

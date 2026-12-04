'use client'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Prose } from '@/components/Prose'
import { formatDate } from '@/lib/formatDate'

type ArticleMeta = {
  title: string
  description: string
  date: string
  tags?: string[]
}

type ArticleLayoutProps = {
  children: ReactNode
  meta: ArticleMeta
  isRssFeed?: boolean
  previousPathname?: string
}

export function ArticleLayout({
  children,
  meta,
  isRssFeed = false,
  previousPathname,
}: ArticleLayoutProps) {
  const router = useRouter()

  if (isRssFeed) {
    return children
  }

  return (
    <Container className="mt-10 sm:mt-16">
      <div className="mx-auto max-w-3xl">
        {previousPathname ? (
          <Button
            size="sm"
            onClick={() => router.back()}
            aria-label="Go back to articles"
            className="mb-6"
          >
            <ArrowLeft
              className="h-4 w-4"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            Back
          </Button>
        ) : (
          <Button size="sm" href="/articles" className="mb-6">
            <ArrowLeft
              className="h-4 w-4"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            All articles
          </Button>
        )}
        <article className="vz-card vz-tone-sky shadow-lg">
          <div className="vz-card-band" aria-hidden="true" />
          <div className="px-6 py-8 sm:px-12 sm:py-12">
            <header className="flex flex-col">
              <h1 className="text-display mt-3 text-ink">{meta.title}</h1>
              <time
                dateTime={meta.date}
                className="order-first text-label text-ink-3"
              >
                {formatDate(meta.date)}
              </time>
            </header>
            <Prose className="mt-6">{children}</Prose>
          </div>
        </article>
      </div>
    </Container>
  )
}

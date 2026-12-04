'use client'
import clsx from 'clsx'
import { ArrowLeft } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Prose } from '@/components/Prose'
import { TableOfContents } from '@/components/TableOfContents'
import { toneClass, toneForArticle } from '@/components/tone'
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
  const pathname = usePathname()
  const tone = toneForArticle({ slug: pathname.replace(/^\/articles\//, '') })

  if (isRssFeed) {
    return children
  }

  return (
    <div className="mt-10 w-full px-4 sm:mt-16 sm:px-8">
      <div className="vz-article-frame">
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
        <div className="vz-article-grid">
          <article className={clsx('vz-card shadow-lg', toneClass(tone))}>
            <div className="vz-card-band" aria-hidden="true" />
            <div className="vz-article">
              <header className="flex flex-col">
                <h1 className="text-display mt-3 text-ink">{meta.title}</h1>
                <time
                  dateTime={meta.date}
                  className="order-first text-label text-ink-3"
                >
                  {formatDate(meta.date)}
                </time>
              </header>
              <Prose id="article-body" className="mt-6">
                {children}
              </Prose>
            </div>
          </article>
          <div className="vz-toc-rail">
            <TableOfContents
              key={pathname}
              contentId="article-body"
              tone={tone}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/Card'
import { Chip } from '@/components/Chip'
import { toneForArticle } from '@/components/tone'
import { formatDate } from '@/lib/formatDate'
import type { ArticleMeta } from '@/lib/getAllArticles'

type ArticlesListProps = {
  articles: ArticleMeta[]
}

export function ArticlesList({ articles }: ArticlesListProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const tags = useMemo(() => {
    const tagSet = new Set<string>()
    for (const article of articles) {
      for (const tag of article.tags ?? []) {
        tagSet.add(tag)
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b))
  }, [articles])

  const filteredArticles = useMemo(() => {
    if (!selectedTag) return articles
    return articles.filter((article) => article.tags?.includes(selectedTag))
  }, [articles, selectedTag])

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      {tags.length > 0 ? (
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="sr-only">Filter by tag</legend>
          <Chip
            pressed={selectedTag === null}
            onClick={() => setSelectedTag(null)}
          >
            All
          </Chip>
          {tags.map((tag) => (
            <Chip
              key={tag}
              pressed={selectedTag === tag}
              onClick={() =>
                setSelectedTag((current) => (current === tag ? null : tag))
              }
            >
              {tag}
            </Chip>
          ))}
        </fieldset>
      ) : null}

      {filteredArticles.length > 0 ? (
        <div className="flex flex-col gap-6">
          {filteredArticles.map((article) => (
            <Card
              key={article.slug}
              as="article"
              titleAs="h2"
              href={`/articles/${article.slug}`}
              tone={toneForArticle(article)}
              eyebrow={
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              }
              title={article.title}
              footer={article.tags?.map((tag) => <Chip key={tag}>{tag}</Chip>)}
            >
              {article.description}
            </Card>
          ))}
        </div>
      ) : (
        <div className="vz-hatch grid min-h-32 place-items-center rounded-lg border-2 border-dashed border-line text-label text-ink-3">
          No articles with that tag yet
        </div>
      )}
    </div>
  )
}

import type { Metadata } from 'next'
import { SimpleLayout } from '@/components/SimpleLayout'
import { type ArticleMeta, getAllArticles } from '@/lib/getAllArticles'
import { ArticlesList } from './ArticlesList'

export const metadata: Metadata = {
  title: 'Articles - Mitch Vostrez',
  description: 'My thoughts and findings that may help you.',
}

export default async function ArticlesIndex() {
  const articles: ArticleMeta[] = (await getAllArticles()).map(
    ({ component, ...meta }) => meta
  )

  return (
    <SimpleLayout
      eyebrow="Articles"
      title="My thoughts and findings that may help you."
      intro="As I go throughout my career I find things that make me think 'this may help others', so I want to share them with the world (and also use as a reference for myself)."
    >
      <ArticlesList articles={articles} />
    </SimpleLayout>
  )
}

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleLayout } from '@/components/ArticleLayout'
import { getAllArticles, getArticle } from '@/lib/articles'

type Props = { params: Promise<{ category: string; slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getAllArticles()).map((article) => {
    const [category, slug] = article.slug.split('/')
    return { category, slug }
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params
  const article = await getArticle(`${category}/${slug}`)
  if (!article) return {}
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author }],
    keywords: article.tags,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      publishedTime: article.date,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params
  const article = await getArticle(`${category}/${slug}`)
  if (!article) notFound()
  const { component: Content, ...meta } = article
  return (
    <ArticleLayout meta={meta}>
      <Content />
    </ArticleLayout>
  )
}

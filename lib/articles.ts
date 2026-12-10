import * as path from 'node:path'
import glob from 'fast-glob'
import type { MDXContent } from 'mdx/types'

/**
 * Articles live in `content/articles/<category>/<slug>/index.mdx`. The YAML
 * frontmatter of each file is exported as `meta` (see next.config.mjs).
 */
export const ARTICLES_DIR = path.join(process.cwd(), 'content/articles')

const DEFAULT_AUTHOR = 'Mitch Vostrez'

type Frontmatter = {
  title: string
  description: string
  /** `YYYY-MM-DD` */
  date: string
  tags?: string[]
  author?: string
  /** Drafts show in `next dev` and are left out of production builds. */
  draft?: boolean
}

export type ArticleMeta = Omit<Frontmatter, 'author'> & {
  /** `<category>/<slug>`, which is also the path under `/articles/`. */
  slug: string
  author: string
}

export type Article = ArticleMeta & { component: MDXContent }

const showDrafts = process.env.NODE_ENV !== 'production'

async function listSlugs(): Promise<string[]> {
  const files = await glob('*/*/index.mdx', { cwd: ARTICLES_DIR })
  return files.map((file) => file.replace(/\/index\.mdx$/, ''))
}

async function importArticle(slug: string): Promise<Article> {
  const [category, name] = slug.split('/')
  const { meta, default: component } = (await import(
    `@/content/articles/${category}/${name}/index.mdx`
  )) as { meta?: Frontmatter; default: MDXContent }
  if (!meta?.title || !meta.description || !meta.date) {
    throw new Error(
      `content/articles/${slug}/index.mdx needs title, description and date in its frontmatter`
    )
  }
  return {
    ...meta,
    // YAML reads an unquoted date as a string or a Date, depending on the parser.
    date: new Date(meta.date).toISOString().slice(0, 10),
    author: meta.author ?? DEFAULT_AUTHOR,
    slug,
    component,
  }
}

/** Newest first. */
export async function getAllArticles(): Promise<Article[]> {
  const articles = await Promise.all((await listSlugs()).map(importArticle))
  return articles
    .filter((article) => showDrafts || !article.draft)
    .sort((a, z) => z.date.localeCompare(a.date))
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  // Only import files that exist: the slug comes from the URL.
  if (!(await listSlugs()).includes(slug)) return undefined
  const article = await importArticle(slug)
  return showDrafts || !article.draft ? article : undefined
}

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { NextResponse } from 'next/server'
import { ARTICLES_DIR, getArticle } from '@/lib/articles'

/** The article's prose: no frontmatter, no import lines. */
function toMarkdown(source: string): string {
  return source
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^import .*\n/gm, '')
    .trim()
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const slug = (await params).slug.join('/')
  const article = await getArticle(slug)

  if (!article) {
    return NextResponse.json(
      { error: `No article with slug "${slug}".` },
      { status: 404 }
    )
  }

  const source = await readFile(join(ARTICLES_DIR, slug, 'index.mdx'), 'utf-8')
  const { component, ...meta } = article

  return NextResponse.json({
    ...meta,
    markdown: toMarkdown(source),
    format: 'markdown',
  })
}

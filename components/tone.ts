import type { ArticleMeta } from '@/lib/getAllArticles'

/** Accent fills from the design system. Text on a tone is always `on-accent`. */
export const TONES = [
  'tangerine',
  'lemon',
  'lime',
  'sky',
  'bubblegum',
  'mint',
] as const

export type Tone = (typeof TONES)[number]

export function toneClass(tone?: Tone): string | undefined {
  return tone ? `vz-tone-${tone}` : undefined
}

/**
 * Band colour per article category (the folder in the slug: `ai/…`, `git/…`,
 * `web/…`). Three tones at most, so a list of articles stays calm. Articles in
 * a new category fall back to `sky`, the articles section's own tone.
 */
const CATEGORY_TONES: Record<string, Tone> = {
  ai: 'sky',
  git: 'lime',
  web: 'bubblegum',
}

export function toneForArticle(article: Pick<ArticleMeta, 'slug'>): Tone {
  const category = article.slug.split('/')[0]
  return CATEGORY_TONES[category] ?? 'sky'
}

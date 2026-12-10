import type { MDXComponents } from 'mdx/types'
import { Callout } from '@/components/Callout'
import { Disclosure } from '@/components/Disclosure'
import { Scrolly, Step } from '@/components/Scrolly'

/**
 * Components every MDX file can use without importing them. Figures that
 * belong to one article live next to its `index.mdx` and are imported there.
 */
const components: MDXComponents = {
  Callout,
  Disclosure,
  Scrolly,
  Step,
}

export function useMDXComponents(): MDXComponents {
  return components
}

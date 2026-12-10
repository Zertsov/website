import createMDX from '@next/mdx'
import { createCssVariablesTheme } from 'shiki'

// Code colours come from CSS variables (styles/code.css), so highlighting
// follows the design tokens instead of a fixed Shiki theme.
const codeTheme = createCssVariablesTheme({
  name: 'voz',
  variablePrefix: '--shiki-',
  fontStyle: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  reactStrictMode: true,
  experimental: {
    scrollRestoration: true,
  },
  // The articles API reads the .mdx sources at request time.
  outputFileTracingIncludes: {
    '/api/articles/**': ['./content/articles/**/*.mdx'],
  },
}

// Turbopack needs serializable loader options, so MDX plugins are named by
// package rather than imported.
const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [
      'remark-gfm',
      'remark-frontmatter',
      // Exports each file's YAML frontmatter as `meta`.
      ['remark-mdx-frontmatter', { name: 'meta' }],
    ],
    rehypePlugins: [
      'rehype-slug',
      [
        'rehype-pretty-code',
        {
          theme: codeTheme,
          keepBackground: false,
          bypassInlineCode: true,
          defaultLang: { block: 'plaintext' },
        },
      ],
    ],
  },
})

export default withMDX(nextConfig)

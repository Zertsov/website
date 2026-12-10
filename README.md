## Getting started

To get started with this template, first install the npm dependencies:

```bash
pnpm install
```

Next, create a `.env.local` file in the root of your project and set the `NEXT_PUBLIC_SITE_URL` variable to your site's public URL:

```
NEXT_PUBLIC_SITE_URL=https://example.com
```

Next, run the development server:

```bash
pnpm dev
```

Finally, open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

## Writing an article

Each article is a folder in `content/articles/<category>/<slug>/` with an
`index.mdx`. The folder path is the URL: `content/articles/web/my-post/index.mdx`
is served at `/articles/web/my-post`. There is nothing else to register.

```mdx
---
title: My post
description: One or two sentences for the article list and link previews.
date: 2026-12-09
tags: [oauth, security]
draft: true
---

Start writing. Headings from `##` down feed the table of contents.
```

- `title`, `description` and `date` are required; the build fails without them.
- `draft: true` shows the post in `pnpm dev` and leaves it out of production.
- The category sets the colour band (`components/tone.ts`).

### Components

These work in any article without an import (they are registered in
`mdx-components.tsx`):

- `<Callout kind="note | tip | warning | idea" title="…">`: an aside.
- `<Disclosure title="…">`: collapsed detail.
- `<Scrolly figure={<MyFigure />}>` with `<Step>` children: prose steps beside
  a sticky figure. The figure reads the current step with `useScrollyStep()`.

Leave a blank line after an opening tag and before a closing tag, so the
markdown between them is parsed as markdown.

### Code blocks

Code is highlighted at build time with Shiki. Options go after the language on
the opening fence, in any combination:

| Option | Effect |
| --- | --- |
| `title="lib/auth.ts"` | A filename bar above the block |
| `{2,4-6}` | Highlight those lines |
| `/word/` | Highlight every match of `word` |
| `showLineNumbers` | Number the lines |
| `caption="…"` | A line of text under the block |

Colours and the look of each option are in `styles/code.css`.

### Interactive figures

Put a figure that belongs to one article next to its `index.mdx` and import it
there. Anything interactive or animated needs `'use client'` at the top.

```mdx
import { CimdFlow } from './CimdFlow'

<Scrolly figure={<CimdFlow />}>
```

`content/articles/web/oauth-without-registration/` is a worked example. Move a
component to `components/` and register it in `mdx-components.tsx` once a
second article needs it.

## Learn more

To learn more about the technologies used in this site template, see the following resources:

- [Tailwind CSS](https://tailwindcss.com/docs) - the official Tailwind CSS documentation
- [Next.js](https://nextjs.org/docs) - the official Next.js documentation
- [Headless UI](https://headlessui.dev) - the official Headless UI documentation
- [MDX](https://mdxjs.com) - the MDX documentation

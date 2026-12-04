import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Chip } from '@/components/Chip'
import { Container } from '@/components/Container'
import { Panel } from '@/components/Panel'
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '@/components/SocialIcons'
import { toneForArticle } from '@/components/tone'
import avatarImage from '@/images/avatar.jpg'
import image1 from '@/images/photos/amberPalace.jpg'
import image2 from '@/images/photos/kelceJersey.jpg'
import image5 from '@/images/photos/sandmanwedding.jpg'
import image3 from '@/images/photos/siblings.jpg'
import image4 from '@/images/photos/waterfall.jpg'
import { formatDate } from '@/lib/formatDate'
import { type ArticleMeta, getAllArticles } from '@/lib/getAllArticles'

const SOCIAL_LINKS = [
  {
    href: 'https://x.com/voz_dev',
    label: 'Follow on Twitter',
    Icon: TwitterIcon,
  },
  {
    href: 'https://github.com/Zertsov',
    label: 'Follow on GitHub',
    Icon: GitHubIcon,
  },
  {
    href: 'https://www.linkedin.com/in/mitch-vostrez/',
    label: 'Follow on LinkedIn',
    Icon: LinkedInIcon,
  },
] as const

type ResumeItem = {
  company: string
  title: string
  start: string
  end: string | { label: string; dateTime: number }
}

const RESUME: ResumeItem[] = [
  {
    company: 'Clerk',
    title: 'Senior Software Engineer',
    start: '2025',
    end: { label: 'Present', dateTime: new Date().getFullYear() },
  },
  {
    company: 'Vercel',
    title: 'Senior Software Engineer',
    start: '2023',
    end: '2025',
  },
  {
    company: 'Cloudflare',
    title: 'Senior Software Engineer',
    start: '2021',
    end: '2023',
  },
  {
    company: 'Visa',
    title: 'Senior Software Engineer',
    start: '2020',
    end: '2021',
  },
  {
    company: 'Target',
    title: 'Senior Software Engineer',
    start: '2017',
    end: '2020',
  },
]

function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Card
      as="article"
      titleAs="h3"
      href={`/articles/${article.slug}`}
      tone={toneForArticle(article)}
      eyebrow={<time dateTime={article.date}>{formatDate(article.date)}</time>}
      title={article.title}
      footer={article.tags
        ?.slice(0, 2)
        .map((tag) => <Chip key={tag}>{tag}</Chip>)}
    >
      {article.description}
    </Card>
  )
}

function Resume() {
  return (
    <Panel title="Work" titleAs="h2" tone="lemon" bodyClassName="p-0">
      <ol className="divide-y-2 divide-line">
        {RESUME.map((role) => {
          const end = typeof role.end === 'string' ? role.end : role.end.label
          const endDateTime =
            typeof role.end === 'string' ? role.end : String(role.end.dateTime)
          return (
            <li
              key={role.company}
              className="flex items-baseline gap-4 px-4 py-3"
            >
              <dl className="flex flex-auto flex-wrap items-baseline gap-x-2">
                <dt className="sr-only">Company</dt>
                <dd className="w-full text-[17px] font-bold text-ink">
                  {role.company}
                </dd>
                <dt className="sr-only">Role</dt>
                <dd className="text-sm text-ink-2">{role.title}</dd>
                <dt className="sr-only">Date</dt>
                <dd className="ml-auto text-label text-ink-3">
                  <time dateTime={role.start}>{role.start}</time>{' '}
                  <span aria-hidden="true">—</span>{' '}
                  <time dateTime={endDateTime}>{end}</time>
                </dd>
              </dl>
            </li>
          )
        })}
      </ol>
    </Panel>
  )
}

function Photos() {
  const rotations = [
    'rotate-2',
    '-rotate-2',
    'rotate-2',
    'rotate-2',
    '-rotate-2',
  ]

  return (
    <div className="mt-16 overflow-hidden py-6 sm:mt-20">
      <div className="flex justify-center gap-5 sm:gap-8">
        {[image1, image2, image3, image4, image5].map((image, imageIndex) => (
          <div
            key={image.src}
            className={clsx(
              'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-lg border-2 border-line bg-paper-2 shadow-md sm:w-72',
              rotations[imageIndex % rotations.length]
            )}
          >
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Mitch Vostrez - Software engineer.',
  description:
    "I'm Mitch, a software engineer based in Austin. A worldwide traveler and Chiefs fan, making AI love Clerk.",
}

export default async function Home() {
  const articles = (await getAllArticles())
    .slice(0, 4)
    .map(({ component, ...meta }) => meta)

  return (
    <>
      <Container className="mt-12 sm:mt-20">
        <div className="max-w-3xl">
          <Image
            src={avatarImage}
            alt=""
            sizes="5rem"
            className="h-20 w-20 rounded-lg border-2 border-line bg-lemon object-cover shadow-md"
            priority
          />
          <h1 className="text-display-xl mt-8 leading-[1.12] text-ink">
            Software engineer, professional{' '}
            <span className="vz-highlight">Top Golf Angry Birds</span> golfer.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2">
            Hey, I’m Mitch, a software engineer based in Austin. I work at{' '}
            <a
              className="font-semibold text-ink underline decoration-tangerine decoration-[3px] underline-offset-[3px]"
              href="http://www.clerk.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Clerk
            </a>
            , helping build tooling to help AI use Clerk the best way possible.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/articles" variant="primary" size="lg">
              Read the articles
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </Button>
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <Button
                key={href}
                href={href}
                icon
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon className="h-5 w-5 fill-current" />
              </Button>
            ))}
          </div>
        </div>
      </Container>
      <Photos />
      <Container className="mt-16 sm:mt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[3fr_2fr]">
          <section aria-labelledby="latest-heading">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="latest-heading" className="text-heading text-ink">
                Latest
              </h2>
              <Button href="/articles" variant="ghost" size="sm">
                All articles
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </Button>
            </div>
            <div className="flex flex-col gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
          <div className="lg:pt-16">
            <Resume />
          </div>
        </div>
      </Container>
    </>
  )
}

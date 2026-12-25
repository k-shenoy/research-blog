import React from 'react'
import Link from 'next/link'
import ThemeToggle from '../components/ThemeToggle'

type Post = {
  title: string
  date: string
  slug: string
}

// Only posts listed here are shown. Older drafts under app/blog/* stay unlisted.
const posts: Post[] = [
  {
    title: 'how much does an oreo cost?',
    date: 'december 21, 2026',
    slug: 'how-much-does-an-oreo-cost',
  },
  {
    title: 'what changes made me more productive?',
    date: 'november 5, 2026',
    slug: 'what-changes-made-me-more-productive',
  },
  {
    title: 'some things i liked and thought this year',
    date: 'may 23, 2026',
    slug: 'some-things-i-liked-and-thought-this-year',
  },
  {
    title: 'going vegan is better than the first-order math suggests',
    date: 'june 15, 2025',
    slug: 'going-vegan-is-better-than-the-first-order-math-suggests',
  },
]

export const metadata = {
  title: 'blog | keshav shenoy',
  description: 'Writing by Keshav Shenoy.',
}

export default function BlogIndex() {
  return (
    <div>
      <ThemeToggle />

      <ul className="space-y-5">
        {posts.map(post => (
          <li key={post.slug} className="post-row">
            <Link href={`/blog/${post.slug}`} className="post-row-link">
              <span className="post-row-title">{post.title}</span>
              <span className="post-row-date">{post.date}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="blog-footer">
        <a
          href="https://substack.com/@keshavks"
          target="_blank"
          rel="noopener noreferrer"
          className="blog-footer-link"
        >
          also mirrored on substack
        </a>
        <span>all views are my own, not my employer&apos;s</span>
      </div>
    </div>
  )
}

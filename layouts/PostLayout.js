import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import { BlogSEO } from '@/components/SEO'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import formatDate from '@/lib/utils/formatDate'
import PostListItem from '@/components/PostListItem'

export default function PostLayout({ frontMatter, authorDetails, next, prev, children }) {
  const { slug, date, title, tags } = frontMatter
  const more = [next, prev].filter(Boolean)

  return (
    <>
      <BlogSEO
        url={`${siteMetadata.siteUrl}/blog/${slug}`}
        authorDetails={authorDetails}
        {...frontMatter}
      />
      <ScrollTopAndComment />
      <article>
        <header className="article-header">
          <time className="meta" dateTime={date}>
            {formatDate(date, { month: 'short' })}
          </time>
          <div className="mt-3">
            <PageTitle>{title}</PageTitle>
          </div>
        </header>
        <div className="article-frame">
          <div className="prose max-w-none pt-8 pb-4 dark:prose-dark">{children}</div>
          {tags?.length > 0 && (
            <p className="mt-10 text-sm leading-7">
              <span className="mr-3">Tags</span>
              {tags.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </p>
          )}
          <footer className="mt-12 hidden border-t border-rule pt-8">
            <Link href="/blog" className="meta">
              More writing
            </Link>
            {more.length > 0 && (
              <ul className="index-list mt-6">
                {more.map((post) => (
                  <PostListItem
                    key={post.slug}
                    slug={post.slug}
                    date={post.date}
                    title={post.title}
                  />
                ))}
              </ul>
            )}
          </footer>
        </div>
      </article>
    </>
  )
}

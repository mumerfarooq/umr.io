import Link from '@/components/Link'
import PostListItem from '@/components/PostListItem'
import { PageSEO } from '@/components/SEO'
import siteMetadata from '@/data/siteMetadata'
import { getAllFilesFrontMatter } from '@/lib/mdx'

const MAX_DISPLAY = 8

export async function getStaticProps() {
  const posts = await getAllFilesFrontMatter('blog')
  return { props: { posts } }
}

export default function Home({ posts }) {
  return (
    <>
      <PageSEO title={siteMetadata.title} description={siteMetadata.description} />

      <section className="home-hero">
        <h1>Umer Farooq</h1>
        <p>San Francisco.</p>
      </section>

      <section className="pt-2">
        {!posts.length && <p>No posts yet.</p>}

        <ul className="index-list">
          {posts.slice(0, MAX_DISPLAY).map((frontMatter) => (
            <PostListItem key={frontMatter.slug} {...frontMatter} />
          ))}
        </ul>

        {posts.length > MAX_DISPLAY && (
          <p className="pt-8 text-[1.15rem]">
            <Link href="/blog" className="quiet-link">
              More here
            </Link>
          </p>
        )}
      </section>
    </>
  )
}

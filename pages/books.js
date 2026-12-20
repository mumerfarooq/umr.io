import siteMetadata from '@/data/siteMetadata'
import { PageSEO } from '@/components/SEO'
import Link from '@/components/Link'
import { recommendedBooks } from '@/data/booksData'

export default function Books() {
  return (
    <>
      <PageSEO
        title={`Bookshelf - ${siteMetadata.author}`}
        description={siteMetadata.description}
      />
      <h1 className="page-heading pt-10 sm:pt-14">Bookshelf</h1>
      <ul className="index-list mt-12">
        {recommendedBooks.map((d) => (
          <li key={d.title}>
            <Link href={d.href} className="index-row">
              <h2>{d.title}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

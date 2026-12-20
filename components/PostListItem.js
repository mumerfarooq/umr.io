import Link from '@/components/Link'
import formatDate from '@/lib/utils/formatDate'

export default function PostListItem({ slug, date, title, prefix = 'blog' }) {
  return (
    <li>
      <Link href={`/${prefix}/${slug}`} className="index-row">
        <h2>{title}</h2>
        <time dateTime={date}>{formatDate(date, { month: 'short' })}</time>
      </Link>
    </li>
  )
}

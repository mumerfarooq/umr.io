import Link from 'next/link'
import kebabCase from '@/lib/utils/kebabCase'

const Tag = ({ text }) => {
  return (
    <Link href={`/tags/${kebabCase(text)}`}>
      <a className="mr-3 text-sm text-ink underline decoration-ink underline-offset-[0.2em]">
        {text.split(' ').join('-')}
      </a>
    </Link>
  )
}

export default Tag

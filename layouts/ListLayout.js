import { useState } from 'react'
import Pagination from '@/components/Pagination'
import PostListItem from '@/components/PostListItem'

export default function ListLayout({
  prefix,
  posts,
  title,
  description,
  initialDisplayPosts = [],
  pagination,
}) {
  const [searchValue, setSearchValue] = useState('')
  const filteredBlogPosts = posts.filter((frontMatter) => {
    const searchContent = frontMatter.title + frontMatter.summary + frontMatter.tags.join(' ')
    return searchContent.toLowerCase().includes(searchValue.toLowerCase())
  })

  const displayPosts =
    initialDisplayPosts.length > 0 && !searchValue ? initialDisplayPosts : filteredBlogPosts

  return (
    <>
      <h1 className="page-heading pt-10 sm:pt-14">{title}</h1>
      {description && <p className="article-dek">{description}</p>}
      {posts.length > 10 && (
        <div className="mt-6">
          <input
            aria-label="Search"
            type="text"
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search"
            className="block w-full max-w-md border-0 border-b border-rule bg-transparent px-0 py-2 text-[1.05rem] text-ink placeholder:text-ink focus:border-ink focus:ring-0"
          />
        </div>
      )}

      <ul className="index-list mt-12">
        {!filteredBlogPosts.length && <li className="py-5">No posts found.</li>}
        {displayPosts.map((frontMatter) => (
          <PostListItem key={frontMatter.slug} prefix={prefix} {...frontMatter} />
        ))}
      </ul>
      {pagination && pagination.totalPages > 1 && !searchValue && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </>
  )
}

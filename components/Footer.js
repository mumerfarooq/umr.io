import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from '@/components/Link'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer className="mt-16 pb-8">
      <div className="grid gap-8 border-t border-rule pt-8 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,0.72fr)]">
        <Link href="/" className="wordmark w-fit no-underline">
          {siteMetadata.headerTitle}
        </Link>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
          {headerNavLinks.map((link) => (
            <li key={link.title}>
              <Link
                href={link.href}
                className="text-[0.78rem] lowercase tracking-[0.04em] text-ink no-underline hover:underline"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4 text-[0.67rem] tracking-[0.04em]">
        <div className="flex items-center gap-4">
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size="5" />
          <SocialIcon kind="github" href={siteMetadata.github} size="5" />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size="5" />
          <SocialIcon kind="twitter" href={siteMetadata.twitter} size="5" />
        </div>
        <p>
          {siteMetadata.author}
          <span className="mx-2">·</span>
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}

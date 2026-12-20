import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import { useRouter } from 'next/router'
import Link from './Link'
import SectionContainer from './SectionContainer'
import Footer from './Footer'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'

const LayoutWrapper = ({ children }) => {
  const router = useRouter()
  const isActiveLink = (href) =>
    href.startsWith('/') && (router.pathname === href || router.pathname.startsWith(`${href}/`))

  return (
    <SectionContainer>
      <div className="flex min-h-screen flex-col">
        <header className="site-header">
          <div className="masthead">
            <Link href="/" aria-label={siteMetadata.headerTitle} className="wordmark">
              {siteMetadata.headerTitle}
            </Link>
            <nav className="primary-nav hidden justify-self-center sm:block" aria-label="Primary">
              <ul className="flex items-center gap-6">
                {headerNavLinks.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : '_self'}
                      aria-current={isActiveLink(link.href) ? 'page' : undefined}
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center justify-end gap-2">
              <ThemeSwitch />
              <MobileNav />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </SectionContainer>
  )
}

export default LayoutWrapper

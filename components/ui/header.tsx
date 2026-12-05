import Link from 'next/link'
import Logo from './logo'
import MobileMenu from './mobile-menu'

const links = [
  { href: '/#developers', label: 'Developers' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="site-header frame">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <MobileMenu links={links} />
    </header>
  )
}

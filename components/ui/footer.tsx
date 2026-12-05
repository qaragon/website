import Link from 'next/link'
import Logo from './logo'
import ContactEmail from './contact-email'

export default function Footer() {
  return (
    <footer>
      <div className="frame">

        {/* Blocks */}
        <div className="grid sm:grid-cols-12 gap-8 py-8 md:py-12">

          {/* 1st block */}
          <div className="sm:col-span-12 lg:col-span-6 order-1 lg:order-none">
            <div className="h-full flex flex-col sm:flex-row lg:flex-col justify-between">
              <div className="mb-4 sm:mb-0">
                <div className="mb-4">
                  <Logo />
                </div>
                <div className="text-sm text-muted max-w-sm">Daily contests and hosted games for apps, events and communities.</div>
                <div className="mt-3 text-sm text-muted">
                  Contact us:{' '}
                  <ContactEmail className="text-bronze hover:text-bronze transition duration-150 ease-in-out" />
                </div>
              </div>
            </div>
          </div>

          {/* Product */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-ink font-medium mb-2">Product</h6>
            <ul className="text-sm space-y-2">
              <li>
                <Link className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="https://api.qaragon.com/">Docs</Link>
              </li>
              <li>
                <Link className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/changelog">Changelog</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-ink font-medium mb-2">Resources</h6>
            <ul className="text-sm space-y-2">
              <li>
                <a className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/#contact">Apply for keys</a>
              </li>
              <li>
                <a className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/#daily">Daily contests</a>
              </li>
              <li>
                <a className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/#developers">Developer tools</a>
              </li>
            </ul>
          </div>

          {/* Showcase */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="text-sm text-ink font-medium mb-2">Showcase</h6>
            <ul className="text-sm space-y-2">
              <li>
                <a className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/#showcase">Customer showcase</a>
              </li>
              <li>
                <a className="text-muted hover:text-bronze transition duration-150 ease-in-out" href="/#word-reveal">Try Word Reveal</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-rule py-6 text-sm text-muted">
          © {new Date().getFullYear()} Qaragon. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

import Header from '@/components/ui/header'
import Footer from '@/components/ui/footer'

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}

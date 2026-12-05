import './css/style.css'

import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata = {
  title: {
    default: 'Qaragon — the contest platform for your community',
    template: '%s · Qaragon',
  },
  description: 'Bring daily word games, live team shows and tournaments to your app. Qaragon handles schedules, scoring and standings through one tenant API.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import {
  Playfair_Display,
  Libre_Baskerville,
  IM_Fell_English,
  Courier_Prime,
  DM_Sans,
} from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '700', '900'],
})

const baskerville = Libre_Baskerville({
  subsets: ['latin'],
  variable: '--font-baskerville',
  display: 'swap',
  weight: ['400', '700'],
})

const imFell = IM_Fell_English({
  subsets: ['latin'],
  variable: '--font-im-fell',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
})

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  variable: '--font-courier',
  display: 'swap',
  weight: ['400', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Alex Morgan — Full Stack Developer',
  description:
    'Full Stack Developer & Creative Technologist based in Jakarta, Indonesia. Building digital experiences that sit at the intersection of engineering precision and design sensibility.',
  keywords: ['Full Stack Developer', 'Next.js', 'TypeScript', 'React', 'Jakarta'],
  authors: [{ name: 'Alex Morgan' }],
  openGraph: {
    title: 'Alex Morgan — Full Stack Developer',
    description: 'All the code that\'s fit to ship.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Alex Morgan Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Morgan — Full Stack Developer',
    description: 'All the code that\'s fit to ship.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${baskerville.variable} ${imFell.variable} ${courierPrime.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}

import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CartProvider } from '@/components/JP/cart-provider'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant' })

export const metadata: Metadata = {
  metadataBase: new URL('https://jashopays.com'),
  title: { default: 'JP — Jasho Pays | Modern Heirlooms', template: '%s | JP — Jasho Pays' },
  description: 'Shop curated jewellery, watches, designer shoes and ornaments from Jasho Pays — modern heirlooms for the beautifully unapologetic.',
  keywords: ['Jasho Pays', 'JP jewellery', 'jewellery Kenya', 'Mombasa jewellery', 'watches Kenya', 'designer shoes Kenya', 'ornaments'],
  alternates: { canonical: '/' },
  openGraph: { title: 'JP — Jasho Pays | Modern Heirlooms', description: 'Curated jewellery and objects for the beautifully unapologetic.', url: '/', siteName: 'Jasho Pays', locale: 'en_KE', type: 'website', images: [{ url: '/JP-hero.png', width: 1200, height: 900, alt: 'JP gold jewellery and black watch' }] },
  twitter: { card: 'summary_large_image', title: 'JP — Jasho Pays', description: 'Modern heirlooms, made to be noticed.', images: ['/JP-hero.png'] },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

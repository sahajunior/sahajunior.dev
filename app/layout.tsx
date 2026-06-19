import type { Metadata, Viewport } from 'next'
import { EmailSidebar } from '@/src/components/EmailSidebar'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Loader } from '@/src/components/Loader'
import { MotionProvider } from '@/src/components/MotionProvider'
import { Nav } from '@/src/components/Nav'
import { SocialSidebar } from '@/src/components/SocialSidebar'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Saha Junior Portfolio',
  title: 'Saha Junior | Full-Stack & Mobile Developer',
  description:
    'Portfolio of Saha Junior, a MERN stack and React Native developer building production-grade web and cross-platform mobile applications.',
  keywords: [
    'Saha Junior',
    'Full-Stack Developer',
    'MERN Stack Developer',
    'React Native Developer',
    'Next.js',
    'Node.js',
    'TypeScript',
  ],
  authors: [{ name: 'Saha Junior' }],
  creator: 'Saha Junior',
  publisher: 'Saha Junior',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'Saha Junior | Full-Stack & Mobile Developer',
    description:
      'Portfolio of Saha Junior, a MERN stack and React Native developer building production-grade web and cross-platform mobile applications.',
    siteName: 'Saha Junior',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saha Junior | Full-Stack & Mobile Developer',
    description:
      'Portfolio of Saha Junior, a MERN stack and React Native developer building production-grade web and cross-platform mobile applications.',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1714',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning>
        <MotionProvider>
          <Loader />
          <Nav />
          <SocialSidebar />
          <EmailSidebar />
          {children}
        </MotionProvider>
      </body>
    </html>
  )
}

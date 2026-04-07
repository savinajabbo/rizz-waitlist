import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { absolute: 'rate my rizz' },
  description:
    'Record 60 seconds. Get roasted by AI. Discover your rizz score, rizz type, and a verdict your group chat will not let you forget. Join the waitlist.',
  openGraph: {
    title: 'rate my rizz',
    description:
      'The app that tells you if you actually have rizz. 60-second video. AI score. Brutal verdict.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'rate my rizz',
    description: '60 seconds. One score. Zero mercy.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}

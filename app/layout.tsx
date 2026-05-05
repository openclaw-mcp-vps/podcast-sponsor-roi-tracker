import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Podcast Sponsor ROI Tracker',
  description: 'Track podcast advertising ROI and conversions. Generate unique promo codes, track conversions by podcast, and calculate true ROI per show.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="314a9346-bcce-43a4-8237-514454b64607"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}

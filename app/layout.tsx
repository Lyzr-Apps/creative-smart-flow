import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Social Content Generator',
  description: 'Generate platform-optimized posts for X, LinkedIn, and Discord from a single topic',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

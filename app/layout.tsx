import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: true,
  themeColor: '#0f172a',
}

export const metadata: Metadata = {
  title: 'Chief Lands - Professional Carpet & Floor Cleaning Tampa Bay',
  description: 'Deep steam carpet cleaning, upholstery, tile & grout services in Tampa Bay. Pet-safe treatments. Free estimates. Call 727-458-5171',
  keywords: 'carpet cleaning Tampa Bay, pet stain removal, upholstery cleaning, tile grout cleaning, professional cleaning services',
  creators: ['Chief Lands'],
  openGraph: {
    title: 'Chief Lands - Professional Carpet & Floor Cleaning Tampa Bay',
    description: 'Deep steam carpet cleaning, upholstery, tile & grout services in Tampa Bay. Pet-safe treatments. Free estimates.',
    type: 'website',
    url: 'https://chieflands.com',
    siteName: 'Chief Lands',
  },
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/logo.jpg" />
      </head>
      <body className="font-sans antialiased bg-slate-900 text-slate-100">{children}</body>
    </html>
  )
}

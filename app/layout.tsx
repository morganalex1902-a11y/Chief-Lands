import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Chief Lands - Professional Carpet & Floor Cleaning Tampa Bay',
  description: 'Deep steam carpet cleaning, upholstery, tile & grout services in Tampa Bay. Pet-safe treatments. Free estimates. Call 727-458-5171',
  keywords: 'carpet cleaning Tampa Bay, pet stain removal, upholstery cleaning, tile grout cleaning',
  openGraph: {
    title: 'Chief Lands - Professional Carpet & Floor Cleaning Tampa Bay',
    description: 'Deep steam carpet cleaning, upholstery, tile & grout services in Tampa Bay. Pet-safe treatments. Free estimates.',
    type: 'website',
    url: 'https://chieflands.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

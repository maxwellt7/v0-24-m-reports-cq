import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Zenith OS - Rich Schefren's $15B AI Business System",
  description:
    "Get personal business guidance from Rich Schefren through 12 custom AI GPTs. Eliminate hidden obstacles and make success automatic for just $27.",
  keywords: "business coaching, AI business tools, Rich Schefren, Strategic Profits, entrepreneurship, business growth",
  openGraph: {
    title: "Zenith OS - Rich Schefren's $15B AI Business System",
    description: "Transform your business with 12 custom AI GPTs trained on $15B in proven strategies.",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ifra Shadab - Portfolio",
  description:
    "Electrical Engineer | AI & Cybersecurity Enthusiast | Innovator. B.Tech Electrical Engineering student at NSUT, passionate about AI/ML, Cybersecurity, and Innovation.",
  generator: "v0.app",
  openGraph: {
    title: "Ifra Shadab - Portfolio",
    description: "Electrical Engineer | AI & Cybersecurity Enthusiast | Innovator",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, maximum-scale=1" />
      </head>

      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

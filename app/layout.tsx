import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MetaFusion Labs | Architecting the Future of Digital Commerce",
  description:
    "Powering ECM Coin and its ecosystem—delivering scalable, low-cost, blockchain infrastructure for e-commerce, trading and beyond.",
  icons: {
    icon: "/favicon.png",
  },
    generator: 'MetaFusion Labs'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

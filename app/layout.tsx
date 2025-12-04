import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Global Waste Management Dashboard",
  description: "Interactive visualization of global and Indonesian waste data (2021-2025)",
    generator: 'v0.app'
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-poppins antialiased bg-[#1a1a1a] text-[#f5f5f5]`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

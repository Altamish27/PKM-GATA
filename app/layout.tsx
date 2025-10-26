import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { GataHeader } from "@/components/gata-header"
import { GataFooter } from "@/components/gata-footer"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "GATA - Panduan MPASI Cerdas",
  description: "Platform AI untuk rekomendasi menu MPASI personal yang mencegah stunting",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={poppins.className}>
        <GataHeader />
        {children}
        <GataFooter />
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { GataHeader } from "@/components/gata-header"
import { GataFooter } from "@/components/gata-footer"
import { AuthProvider } from "@/hooks/use-auth"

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
      <body className="font-poppins">
        <AuthProvider>
          <GataHeader />
          {children}
          <GataFooter />
        </AuthProvider>
      </body>
    </html>
  )
}

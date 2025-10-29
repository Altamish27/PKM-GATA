import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { GataHeader } from "@/components/gata-header"
import { GataFooter } from "@/components/gata-footer"
import { AuthProvider } from "@/hooks/use-auth"

export const metadata: Metadata = {
  title: {
    default: "GATA - Gizi Asisten Terpadu Anak",
    template: "%s | GATA"
  },
  description: "GATA (Gizi Asisten Terpadu Anak) - Platform AI untuk rekomendasi menu MPASI personal yang mencegah stunting. Panduan lengkap gizi dan nutrisi untuk tumbuh kembang optimal anak Indonesia.",
  keywords: ["GATA", "MPASI", "Gizi Anak", "Stunting", "Nutrisi Anak", "Menu MPASI", "Kesehatan Anak", "Tumbuh Kembang"],
  authors: [{ name: "Tim GATA" }],
  creator: "Tim GATA",
  publisher: "GATA",
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://gata.vercel.app',
    title: 'GATA - Gizi Asisten Terpadu Anak',
    description: 'Platform AI untuk rekomendasi menu MPASI personal yang mencegah stunting',
    siteName: 'GATA',
    images: [
      {
        url: '/logo/logo.png',
        width: 1200,
        height: 630,
        alt: 'GATA - Gizi Asisten Terpadu Anak',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GATA - Gizi Asisten Terpadu Anak',
    description: 'Platform AI untuk rekomendasi menu MPASI personal yang mencegah stunting',
    images: ['/logo/logo.png'],
  },
  // Use the logo in public/logo as the site icons (favicon, apple, shortcut)
  icons: {
    icon: '/logo/logo.png',
    shortcut: '/logo/logo.png',
    apple: '/logo/logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'Next.js',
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

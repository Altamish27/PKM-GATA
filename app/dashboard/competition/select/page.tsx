"use client"

import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check, Users, Trophy, Calendar } from "lucide-react"
import Link from "next/link"
import { Code, Palette, FileText, Sparkles } from "lucide-react"

export default function SelectCompetitionPage() {
  const searchParams = useSearchParams()
  const competitionId = searchParams.get("id")

  const competitions = [
    {
      id: "cp",
      name: "Competitive Programming",
      icon: Code,
      maxMembers: 3,
      description:
        "Uji kemampuan algoritma dan pemrogramanmu dalam menyelesaikan berbagai permasalahan komputasi yang menantang.",
      prize: "15 Juta",
      timeline: "25-27 Maret 2025",
    },
    {
      id: "uiux",
      name: "UI/UX Design",
      icon: Palette,
      maxMembers: 3,
      description:
        "Tunjukkan kreativitasmu dalam merancang antarmuka yang menarik, intuitif, dan user-friendly untuk aplikasi digital.",
      prize: "12 Juta",
      timeline: "25-27 Maret 2025",
    },
    {
      id: "poster",
      name: "Poster Design",
      icon: Sparkles,
      maxMembers: 2,
      description:
        "Ciptakan desain poster yang eye-catching dan komunikatif untuk menyampaikan pesan dengan visual yang kuat.",
      prize: "8 Juta",
      timeline: "25-27 Maret 2025",
    },
    {
      id: "kti",
      name: "Karya Tulis Ilmiah",
      icon: FileText,
      maxMembers: 4,
      description:
        "Tuangkan ide inovatif dan hasil risetmu dalam bentuk karya tulis ilmiah yang berkualitas dan berdampak.",
      prize: "10 Juta",
      timeline: "25-27 Maret 2025",
    },
  ]

  const selectedCompetition = competitions.find((c) => c.id === competitionId)

  const handleConfirm = () => {
    // In production, save to database
    console.log("Selected competition:", competitionId)
    window.location.href = "/dashboard"
  }

  if (!selectedCompetition) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark flex items-center justify-center px-4">
        <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-white mb-4">Lomba tidak ditemukan</p>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold">
                Kembali ke Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="mb-6 border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
            <CardHeader className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 flex items-center justify-center border-2 border-dinamik-lime/30">
                <selectedCompetition.icon className="w-10 h-10 text-dinamik-lime" />
              </div>
              <CardTitle className="text-3xl text-white">{selectedCompetition.name}</CardTitle>
              <CardDescription className="text-gray-400 text-lg">
                Konfirmasi pilihan kategori lomba Anda
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="bg-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg p-6">
                <p className="text-gray-300 leading-relaxed">{selectedCompetition.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg p-4">
                  <Users className="w-8 h-8 text-dinamik-lime mb-2" />
                  <p className="text-gray-400 text-sm mb-1">Anggota Tim</p>
                  <p className="text-white font-bold">Max {selectedCompetition.maxMembers} orang</p>
                </div>

                <div className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg p-4">
                  <Trophy className="w-8 h-8 text-dinamik-lime mb-2" />
                  <p className="text-gray-400 text-sm mb-1">Total Hadiah</p>
                  <p className="text-white font-bold">{selectedCompetition.prize}</p>
                </div>

                <div className="bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg p-4">
                  <Calendar className="w-8 h-8 text-dinamik-lime mb-2" />
                  <p className="text-gray-400 text-sm mb-1">Jadwal</p>
                  <p className="text-white font-bold text-sm">{selectedCompetition.timeline}</p>
                </div>
              </div>

              <div className="bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg p-5">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Check className="w-5 h-5 text-dinamik-lime" />
                  Yang Perlu Anda Lakukan:
                </h3>
                <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
                  <li>Konfirmasi pilihan lomba</li>
                  <li>
                    Tambahkan anggota tim (opsional, maksimal {selectedCompetition.maxMembers} orang termasuk ketua)
                  </li>
                  <li>Upload bukti pembayaran</li>
                  <li>Tunggu verifikasi dari admin</li>
                  <li>
                    {selectedCompetition.id === "cp"
                      ? "Dapatkan kredensial untuk platform kompetisi"
                      : "Upload karya sesuai deadline"}
                  </li>
                </ol>
              </div>

              <div className="flex gap-4">
                <Link href="/dashboard" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-dinamik-lime/20 text-white hover:bg-dinamik-lime/10 bg-transparent"
                  >
                    Batal
                  </Button>
                </Link>
                <Button
                  onClick={handleConfirm}
                  className="flex-1 bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold"
                >
                  <Check className="mr-2 w-4 h-4" />
                  Konfirmasi Pilihan
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

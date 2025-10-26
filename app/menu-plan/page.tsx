"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Download, Share2, Edit } from "lucide-react"
import jsPDF from "jspdf"
import "jspdf-autotable"

interface ChildData {
  childName: string
  childAge: string
  childWeight: string
  childHeight: string
  allergies: string[]
  localFoods: string[]
}

export default function MenuPlanPage() {
  const [childData, setChildData] = useState<ChildData | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const data = localStorage.getItem("childData")
    if (data) {
      setChildData(JSON.parse(data))
    }
  }, [])

  // Menu data untuk satu minggu
  const menuData = [
    {
      day: "Senin",
      time: "08:00",
      meals: "Bubur beras putih, Daging ayam, Wortel",
      nutrition: "170 kcal • 8g protein",
    },
    { day: "Senin", time: "12:00", meals: "Nasi putih, Ikan gabus, Bayam", nutrition: "200 kcal • 10g protein" },
    { day: "Senin", time: "15:00", meals: "Bubur jagung, Susu formula", nutrition: "140 kcal • 5g protein" },
    {
      day: "Selasa",
      time: "08:00",
      meals: "Bubur beras merah, Telur ayam, Brokoli",
      nutrition: "180 kcal • 9g protein",
    },
    { day: "Selasa", time: "12:00", meals: "Kentang tumbuk, Daging sapi, Tomat", nutrition: "210 kcal • 11g protein" },
    { day: "Selasa", time: "15:00", meals: "Bubur nasi kuning, Yogurt", nutrition: "135 kcal • 6g protein" },
    {
      day: "Rabu",
      time: "08:00",
      meals: "Bubur beras coklat, Ayam cincang, Wortel",
      nutrition: "175 kcal • 8g protein",
    },
    { day: "Rabu", time: "12:00", meals: "Nasi, Tahu goreng, Sayur bayam", nutrition: "190 kcal • 9g protein" },
    { day: "Rabu", time: "15:00", meals: "Bubur singkong, Susu sapi", nutrition: "145 kcal • 5g protein" },
    { day: "Kamis", time: "08:00", meals: "Bubur beras putih, Ikan patin, Wortel", nutrition: "165 kcal • 9g protein" },
    { day: "Kamis", time: "12:00", meals: "Nasi, Daging ayam, Brokoli", nutrition: "205 kcal • 11g protein" },
    { day: "Kamis", time: "15:00", meals: "Bubur maize, Keju cheddar", nutrition: "150 kcal • 6g protein" },
    { day: "Jumat", time: "08:00", meals: "Bubur beras putih, Telur rebus, Labu", nutrition: "170 kcal • 7g protein" },
    { day: "Jumat", time: "12:00", meals: "Nasi, Ikan tenggiri, Buncis", nutrition: "200 kcal • 10g protein" },
    { day: "Jumat", time: "15:00", meals: "Bubur beras merah, Yogurt plain", nutrition: "140 kcal • 5g protein" },
  ]

  const handleDownloadPDF = () => {
    setIsDownloading(true)

    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.getHeight()

      // Header
      doc.setFillColor(59, 130, 246) // Eastern blue
      doc.rect(0, 0, pageWidth, 40, "F")

      doc.setTextColor(255, 255, 255)
      doc.setFontSize(24)
      doc.text("GATA", 20, 25)
      doc.setFontSize(10)
      doc.text("Panduan MPASI Cerdas", 20, 32)

      // Title
      doc.setTextColor(0, 0, 0)
      doc.setFontSize(16)
      doc.text("Rekomendasi Menu MPASI", 20, 55)

      if (childData) {
        doc.setFontSize(11)
        doc.text(`Nama Anak: ${childData.childName}`, 20, 65)
        doc.text(`Usia: ${childData.childAge} bulan`, 20, 72)
        doc.text(`Berat Badan: ${childData.childWeight} kg | Tinggi: ${childData.childHeight} cm`, 20, 79)
        doc.text(`Tanggal: ${new Date().toLocaleDateString("id-ID")}`, 20, 86)
      }

      // Menu table
      const tableData = menuData.map((item) => [item.day, item.time, item.meals, item.nutrition])
      ;(doc as any).autoTable({
        startY: 95,
        head: [["Hari", "Jam", "Menu Makanan", "Nutrisi"]],
        body: tableData,
        margin: 20,
        columnStyles: {
          0: { cellWidth: 25 },
          1: { cellWidth: 20 },
          2: { cellWidth: 80 },
          3: { cellWidth: 40 },
        },
        headStyles: {
          fillColor: [59, 130, 246],
          textColor: [255, 255, 255],
          fontStyle: "bold",
        },
      })

      // Tips section
      let yPosition = (doc as any).lastAutoTable.finalY + 15

      doc.setFillColor(219, 234, 254)
      doc.rect(20, yPosition, pageWidth - 40, 8, "F")
      doc.setFontSize(12)
      doc.setFont(undefined, "bold")
      doc.text("Tips Pemberian MPASI", 25, yPosition + 6)

      yPosition += 12

      const tips = [
        "Mulai dengan porsi kecil (2-3 sendok) dan tingkatkan secara bertahap",
        "Berikan makanan baru satu per satu dengan jarak 3-5 hari untuk deteksi alergi",
        "Variasikan warna dan tekstur makanan untuk nutrisi yang lengkap",
        "Pastikan anak dalam kondisi sehat saat memberikan makanan baru",
        "Jangan tambahkan garam atau gula pada MPASI anak di awal",
      ]

      doc.setFontSize(10)
      doc.setFont(undefined, "normal")
      doc.setTextColor(0, 0, 0)

      tips.forEach((tip) => {
        const lines = doc.splitTextToSize(tip, pageWidth - 40)
        doc.text(lines, 25, yPosition)
        yPosition += 6 * lines.length + 3
      })

      // Footer
      doc.setFontSize(8)
      doc.setTextColor(128, 128, 128)
      doc.text("Dokumen ini dibuat oleh GATA - Platform AI untuk Rekomendasi MPASI", 20, pageHeight - 10)

      doc.save(`GATA_Menu_${childData?.childName || "MPASI"}_${new Date().toISOString().split("T")[0]}.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Gagal membuat PDF. Silakan coba lagi.")
    } finally {
      setIsDownloading(false)
    }
  }

  if (!childData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-eastern-blue-600 text-lg">Memuat data anak Anda...</p>
            <Link href="/input-data">
              <Button className="mt-4 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                Buat Profil Anak
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8 font-semibold"
        >
          <ChevronLeft size={20} />
          Kembali ke Beranda
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-2">Rekomendasi Menu MPASI</h1>
          <p className="text-eastern-blue-700 text-lg">
            Menu personal untuk <span className="font-bold">{childData.childName}</span> ({childData.childAge} bulan) -
            Diperbarui: {new Date().toLocaleDateString("id-ID")}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <Link href="/input-data">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:opacity-90">
              <Edit size={18} />
              Edit Data Anak
            </Button>
          </Link>
          <Button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:opacity-90 disabled:opacity-50"
          >
            <Download size={18} />
            {isDownloading ? "Mengunduh..." : "Unduh PDF"}
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 border-eastern-blue-300 text-eastern-blue-600 bg-white hover:bg-eastern-blue-50"
          >
            <Share2 size={18} />
            Bagikan
          </Button>
        </motion.div>

        {/* Menu Table */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl border-2 border-eastern-blue-100 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">📅 Menu Mingguan</h2>
            <p className="text-eastern-blue-100 text-sm mt-1">Rekomendasi lengkap untuk 1 minggu penuh</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-eastern-blue-50 border-b-2 border-eastern-blue-200">
                  <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Hari</th>
                  <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Jam</th>
                  <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Menu Makanan</th>
                  <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Nutrisi</th>
                </tr>
              </thead>
              <tbody>
                {menuData.map((item, idx) => (
                  <motion.tr
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    className="border-b border-eastern-blue-100 hover:bg-eastern-blue-50/50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 font-semibold text-eastern-blue-900 text-sm">{item.day}</td>
                    <td className="px-6 py-4 text-eastern-blue-700 text-sm font-medium">{item.time}</td>
                    <td className="px-6 py-4 text-eastern-blue-700 text-sm">{item.meals}</td>
                    <td className="px-6 py-4 text-eastern-blue-600 text-sm bg-eastern-blue-50/30">{item.nutrition}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-8 py-6 bg-eastern-blue-50 border-t-2 border-eastern-blue-100">
            <p className="text-eastern-blue-700 font-semibold">
              📊 Total Kalori per Hari: ~510 kcal | Total Protein: ~23-26g
            </p>
          </div>
        </motion.div>

        {/* Detail Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-2xl p-6 border-2 border-eastern-blue-100 shadow-lg">
            <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">👶 Info Anak</h3>
            <div className="space-y-2 text-sm text-eastern-blue-700">
              <p>
                <span className="font-semibold">Nama:</span> {childData.childName}
              </p>
              <p>
                <span className="font-semibold">Usia:</span> {childData.childAge} bulan
              </p>
              <p>
                <span className="font-semibold">Berat:</span> {childData.childWeight} kg
              </p>
              <p>
                <span className="font-semibold">Tinggi:</span> {childData.childHeight} cm
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border-2 border-eastern-blue-100 shadow-lg">
            <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">🚫 Alergi</h3>
            <div className="flex flex-wrap gap-2">
              {childData.allergies.length > 0 ? (
                childData.allergies.map((allergy, idx) => (
                  <span key={idx} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    {allergy}
                  </span>
                ))
              ) : (
                <p className="text-eastern-blue-600 text-sm">Tidak ada alergi tercatat</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border-2 border-eastern-blue-100 shadow-lg">
            <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">🌾 Pangan Lokal</h3>
            <div className="flex flex-wrap gap-2">
              {childData.localFoods.length > 0 ? (
                childData.localFoods.map((food, idx) => (
                  <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {food}
                  </span>
                ))
              ) : (
                <p className="text-eastern-blue-600 text-sm">Belum dipilih</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 rounded-3xl p-8 border-2 border-eastern-blue-200"
        >
          <h3 className="text-2xl font-bold text-eastern-blue-900 mb-6">💡 Tips Pemberian MPASI</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Mulai dengan porsi kecil (2-3 sendok) dan tingkatkan secara bertahap",
              "Berikan makanan baru satu per satu dengan jarak 3-5 hari untuk deteksi alergi",
              "Variasikan warna dan tekstur makanan untuk nutrisi yang lengkap",
              "Pastikan anak dalam kondisi sehat saat memberikan makanan baru",
              "Jangan tambahkan garam atau gula pada MPASI anak di awal",
              "Gunakan bahan-bahan segar dan steril dalam membuat MPASI",
            ].map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex gap-3 items-start"
              >
                <div className="w-6 h-6 rounded-full bg-eastern-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <span className="text-eastern-blue-700">{tip}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

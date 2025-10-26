"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Apple, BookOpen, Heart, ChevronRight, Sparkles, Users, Leaf, ArrowRight, MessageCircle } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      <HeroSection />
      <FeaturesSection />
      <EducationSection />
      <MenuPreviewSection />
      <InputSection />

      {/* Floating Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white shadow-lg hover:shadow-eastern-blue-500/50 flex items-center justify-center"
      >
        <MessageCircle size={24} />
      </motion.button>

      {/* Chat Dialog */}
      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 right-6 z-40 w-96 h-96 bg-white rounded-2xl shadow-2xl border-2 border-eastern-blue-200 flex flex-col overflow-hidden"
        >
          <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 p-4 text-white flex justify-between items-center">
            <h3 className="font-bold">Asisten GATA</h3>
            <button onClick={() => setChatOpen(false)} className="text-white hover:bg-eastern-blue-700 p-1 rounded">
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-eastern-blue-50">
            <div className="space-y-3">
              <div className="bg-eastern-blue-100 p-3 rounded-lg text-sm text-eastern-blue-900 rounded-tl-none">
                Halo! Tanya apa saja tentang MPASI dan gizi anak. 😊
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-eastern-blue-200">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Tanya..."
                className="flex-1 px-3 py-2 border border-eastern-blue-200 rounded-lg text-sm focus:outline-none focus:border-eastern-blue-500"
              />
              <button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white px-3 py-2 rounded-lg">
                →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </main>
  )
}

function HeroSection() {
  const galleryImages = [
    { position: "top-left", emoji: "🥕" },
    { position: "top-right", emoji: "🍗" },
    { position: "bottom-left", emoji: "🍲" },
    { position: "bottom-right", emoji: "🥜" },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grid-pattern"></div>
        </div>
      </div>

      {/* Animasi Galeri - Bergantian */}
      <div className="absolute inset-0 pointer-events-none">
        {galleryImages.map((img, idx) => (
          <motion.div
            key={idx}
            className={`absolute w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white shadow-xl border-4 border-eastern-blue-200 flex items-center justify-center text-5xl md:text-6xl
              ${img.position === "top-left" ? "top-10 left-5 md:top-20 md:left-10" : ""}
              ${img.position === "top-right" ? "top-10 right-5 md:top-20 md:right-10" : ""}
              ${img.position === "bottom-left" ? "bottom-10 left-5 md:bottom-20 md:left-10" : ""}
              ${img.position === "bottom-right" ? "bottom-10 right-5 md:bottom-20 md:right-10" : ""}
            `}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1, 1, 0.5],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              delay: idx * 1,
              repeat: Number.POSITIVE_INFINITY,
              times: [0, 0.2, 0.8, 1],
            }}
          >
            {img.emoji}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="bg-eastern-blue-100 backdrop-blur-sm border border-eastern-blue-300 rounded-full px-6 py-2">
              <span className="text-eastern-blue-700 font-semibold">Nutrisi Terbaik Untuk Buah Hati</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-eastern-blue-600 via-eastern-blue-500 to-eastern-blue-600 bg-clip-text text-transparent">
              GATA
            </span>
            <br />
            <span className="text-eastern-blue-900">Panduan MPASI Cerdas</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-eastern-blue-700 mb-10 max-w-2xl mx-auto"
          >
            Platform AI yang membantu ibu memberikan rekomendasi menu MPASI yang sehat, personal, dan disesuaikan dengan
            pangan lokal untuk mencegah stunting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/input-data">
              <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-bold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-eastern-blue-500/50 transition-all duration-300 hover:scale-105">
                Mulai Sekarang
                <ChevronRight className="ml-2" />
              </Button>
            </Link>
            <Link href="/akun">
              <Button
                variant="outline"
                className="border-eastern-blue-300 text-eastern-blue-600 hover:bg-eastern-blue-50 px-8 py-6 text-lg rounded-full bg-white"
              >
                Akun Saya
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-eastern-blue-500 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            className="w-1.5 h-1.5 bg-eastern-blue-500 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: Apple,
      title: "Rekomendasi Personal",
      description: "Menu MPASI yang disesuaikan dengan usia, berat badan, dan kebutuhan nutrisi anak Anda",
    },
    {
      icon: Leaf,
      title: "Pangan Lokal",
      description: "Alternatif makanan berdasarkan pangan lokal yang tersedia di daerah Anda",
    },
    {
      icon: Heart,
      title: "Pantau Alergi",
      description: "Fitur lengkap untuk mencatat dan menghindari makanan pemicu alergi anak",
    },
    {
      icon: BookOpen,
      title: "Edukasi Gizi",
      description: "Panduan lengkap tentang gizi, ASI, dan MPASI dari pakar kesehatan",
    },
  ]

  return (
    <section id="fitur" className="py-20 bg-gradient-to-b from-eastern-blue-50 via-white to-eastern-blue-50 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
            Fitur <span className="text-eastern-blue-600">Unggulan</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">Lengkapi kebutuhan gizi anak Anda dengan fitur-fitur canggih</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-eastern-blue-100 transition-all duration-300"
            >
              <motion.div
                className="w-14 h-14 rounded-full bg-gradient-to-br from-eastern-blue-200 to-eastern-blue-300 flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon className="w-7 h-7 text-eastern-blue-700" />
              </motion.div>
              <h3 className="text-eastern-blue-900 font-bold text-lg mb-3">{feature.title}</h3>
              <p className="text-eastern-blue-700 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-eastern-blue-400 rounded-full opacity-20"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-eastern-blue-700 rounded-full opacity-20"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Kenapa GATA <span className="text-eastern-blue-200">Penting?</span>
          </h2>

          <p className="text-xl text-eastern-blue-100 mb-8 leading-relaxed">
            Stunting adalah masalah gizi serius yang mempengaruhi pertumbuhan dan perkembangan anak. Pemberian MPASI
            yang tepat sejak usia 6 bulan adalah kunci pencegahan stunting.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <Heart className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Gizi Seimbang</h3>
              <p className="text-eastern-blue-100">Protein, vitamin, mineral yang tepat untuk pertumbuhan optimal</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <Users className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Monitoring Rutin</h3>
              <p className="text-eastern-blue-100">Pantau perkembangan anak melalui tracking berat dan tinggi badan</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
            >
              <BookOpen className="w-10 h-10 text-eastern-blue-200 mx-auto mb-4" />
              <h3 className="text-white font-bold text-lg mb-2">Edukasi Orang Tua</h3>
              <p className="text-eastern-blue-100">Pengetahuan lengkap tentang nutrisi dan pola makan sehat anak</p>
            </motion.div>
          </div>

          <Link href="/edukasi">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-12">
              <Button className="bg-white text-eastern-blue-600 hover:bg-eastern-blue-50 font-bold px-10 py-6 text-lg rounded-full">
                Pelajari Lebih Lanjut
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function MenuPreviewSection() {
  const previewData = [
    {
      day: "Senin",
      time: "08:00",
      menu: "Bubur beras putih, Daging ayam, Wortel",
      nutrition: "170 kcal • 8g protein",
    },
    {
      day: "Senin",
      time: "12:00",
      menu: "Nasi putih, Ikan gabus, Bayam",
      nutrition: "200 kcal • 10g protein",
    },
    {
      day: "Senin",
      time: "15:00",
      menu: "Bubur jagung, Susu formula",
      nutrition: "140 kcal • 5g protein",
    },
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">Rekomendasi Menu MPASI Anda</h2>
          <p className="text-eastern-blue-700 text-lg">Contoh rekomendasi menu personal untuk anak 6 bulan</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-eastern-blue-100 overflow-hidden">
            <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
              <h3 className="text-2xl font-bold text-white">📅 Menu Rekomendasi</h3>
              <p className="text-eastern-blue-100 text-sm mt-1">Preview untuk 1 hari penuh</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-eastern-blue-50 border-b-2 border-eastern-blue-100">
                    <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Hari</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Jam</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Menu Makanan</th>
                    <th className="px-6 py-4 text-left text-eastern-blue-900 font-bold text-sm">Nutrisi</th>
                  </tr>
                </thead>
                <tbody>
                  {previewData.map((row, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="border-b border-eastern-blue-100 hover:bg-eastern-blue-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-eastern-blue-900 text-sm">{row.day}</td>
                      <td className="px-6 py-4 text-eastern-blue-700 text-sm font-medium">{row.time}</td>
                      <td className="px-6 py-4 text-eastern-blue-700 text-sm">{row.menu}</td>
                      <td className="px-6 py-4 text-eastern-blue-600 text-sm bg-eastern-blue-50/30">{row.nutrition}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-8 py-6 bg-eastern-blue-50 flex justify-between items-center">
              <p className="text-eastern-blue-700 font-semibold">Total Kalori Harian: 510 kcal</p>
              <Link href="/menu-plan">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:opacity-90">
                  Lihat Lengkap →
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function InputSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-eastern-blue-50 to-white relative overflow-hidden">
      <div className="absolute inset-0">
        {["Menu Personal", "Gizi Sehat", "Anak Sehat", "Tumbuh Optimal"].map((text, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-eastern-blue-100/20 text-2xl md:text-4xl font-bold"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
            Mulai <span className="text-eastern-blue-600">Sekarang</span>
          </h2>
          <p className="text-eastern-blue-700 text-lg">
            Isi data anak Anda dan dapatkan rekomendasi menu MPASI yang personal dalam hitungan detik
          </p>
        </motion.div>

        <Link href="/input-data">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 border-2 border-eastern-blue-300 rounded-3xl p-8 hover:border-eastern-blue-500 transition-all cursor-pointer hover:shadow-xl">
              <div className="flex items-center justify-center gap-4">
                <Sparkles className="w-10 h-10 text-eastern-blue-600" />
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-eastern-blue-900">Dapatkan Rekomendasi Menu</h3>
                  <p className="text-eastern-blue-700">Klik untuk mulai membuat profil anak Anda</p>
                </div>
                <ChevronRight className="w-6 h-6 text-eastern-blue-600 ml-auto" />
              </div>
            </div>
          </motion.div>
        </Link>
      </div>
    </section>
  )
}

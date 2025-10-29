"use client"

import { motion } from "framer-motion"
import { BookOpen, Heart, Apple, AlertCircle, TrendingUp, Baby, Utensils, Shield, CheckCircle, Calendar, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function EdukasiPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-eastern-blue-50 via-white to-eastern-blue-100 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-grid-pattern"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center mb-6">
              <Image
                src="/logo/logo.png"
                alt="GATA Logo"
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
            <h1 className="text-4xl md:text-6xl text-eastern-blue-900 mb-6">
              Edukasi <span className="text-eastern-blue-600">Gizi Anak</span>
            </h1>
            <p className="text-lg md:text-xl text-eastern-blue-700 leading-relaxed">
              Panduan lengkap tentang MPASI, pencegahan stunting, dan nutrisi optimal untuk tumbuh kembang anak yang sehat
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-12 bg-white border-b-2 border-eastern-blue-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: Apple, label: "MPASI", href: "#mpasi" },
              { icon: AlertCircle, label: "Stunting", href: "#stunting" },
              { icon: Utensils, label: "Menu Sehat", href: "#menu-sehat" },
              { icon: Shield, label: "Tips Nutrisi", href: "#tips" },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-6 py-3 bg-eastern-blue-50 hover:bg-eastern-blue-100 border-2 border-eastern-blue-200 rounded-full transition-colors"
              >
                <item.icon className="w-5 h-5 text-eastern-blue-600" />
                <span className="text-eastern-blue-900 font-medium">{item.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* MPASI Section */}
      <section id="mpasi" className="py-20 bg-gradient-to-b from-white to-eastern-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl text-eastern-blue-900 mb-4">
                Makanan Pendamping ASI <span className="text-eastern-blue-600">(MPASI)</span>
              </h2>
              <p className="text-lg text-eastern-blue-700">
                Panduan lengkap pemberian makanan pendamping ASI untuk bayi usia 6 bulan ke atas
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="p-6 border-2 border-eastern-blue-200 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-eastern-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-eastern-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl text-eastern-blue-900 font-semibold mb-2">Kapan Memulai MPASI?</h3>
                    <p className="text-eastern-blue-700 leading-relaxed">
                      MPASI dimulai saat bayi berusia <strong>6 bulan</strong>. Sebelum usia ini, ASI eksklusif sudah mencukupi kebutuhan nutrisi bayi. Tanda-tanda bayi siap MPASI: bisa duduk dengan bantuan, tertarik dengan makanan, dan refleks lidah berkurang.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2 border-eastern-blue-200 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-eastern-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Utensils className="w-6 h-6 text-eastern-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl text-eastern-blue-900 font-semibold mb-2">Tekstur MPASI</h3>
                    <p className="text-eastern-blue-700 leading-relaxed">
                      <strong>6-8 bulan:</strong> Bubur halus/puree<br />
                      <strong>8-10 bulan:</strong> Makanan lumat<br />
                      <strong>10-12 bulan:</strong> Makanan cincang<br />
                      <strong>12+ bulan:</strong> Makanan keluarga
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-8 border-2 border-eastern-blue-300 bg-gradient-to-br from-eastern-blue-50 to-white">
              <h3 className="text-2xl text-eastern-blue-900 font-semibold mb-6 flex items-center gap-2">
                <Apple className="w-7 h-7 text-eastern-blue-600" />
                Prinsip MPASI yang Baik
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Berikan makanan bergizi seimbang dengan 4 bintang (karbohidrat, protein hewani, protein nabati, sayur/buah)",
                  "Frekuensi makan 2-3 kali sehari ditambah camilan sehat 1-2 kali",
                  "Porsi disesuaikan dengan usia dan nafsu makan anak",
                  "Responsive feeding - biarkan anak mengatur kenyang dan lapar",
                  "Variasi makanan untuk mengenalkan berbagai rasa dan nutrisi",
                  "Hindari gula, garam, dan MSG berlebihan untuk anak di bawah 1 tahun"
                ].map((text, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-eastern-blue-600 flex-shrink-0 mt-1" />
                    <p className="text-eastern-blue-800">{text}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Stunting Section */}
      <section id="stunting" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-eastern-blue-200 to-eastern-blue-300 rounded-full mb-6">
                <AlertCircle className="w-10 h-10 text-eastern-blue-700" />
              </div>
              <h2 className="text-3xl md:text-5xl text-eastern-blue-900 mb-4">
                Pencegahan <span className="text-eastern-blue-600">Stunting</span>
              </h2>
              <p className="text-lg text-eastern-blue-700">
                Memahami stunting dan cara mencegahnya untuk masa depan anak yang lebih cerah
              </p>
            </div>

            <Card className="p-8 mb-8 border-2 border-eastern-blue-200 bg-gradient-to-br from-eastern-blue-50 to-white">
              <h3 className="text-2xl text-eastern-blue-900 font-semibold mb-4">Apa itu Stunting?</h3>
              <p className="text-eastern-blue-800 leading-relaxed mb-4">
                Stunting adalah kondisi gagal tumbuh pada anak akibat kekurangan gizi kronis, terutama dalam 1000 hari pertama kehidupan (sejak janin hingga usia 2 tahun). Anak dengan stunting memiliki tinggi badan lebih pendek dari standar usianya.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg border-2 border-eastern-blue-200">
                  <TrendingUp className="w-8 h-8 text-eastern-blue-600 mb-2" />
                  <h4 className="text-eastern-blue-900 font-semibold mb-1">Dampak Fisik</h4>
                  <p className="text-sm text-eastern-blue-700">Tinggi badan tidak optimal, sistem kekebalan tubuh lemah</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-eastern-blue-200">
                  <Baby className="w-8 h-8 text-eastern-blue-600 mb-2" />
                  <h4 className="text-eastern-blue-900 font-semibold mb-1">Dampak Kognitif</h4>
                  <p className="text-sm text-eastern-blue-700">Perkembangan otak terhambat, prestasi belajar menurun</p>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-eastern-blue-200">
                  <Heart className="w-8 h-8 text-eastern-blue-600 mb-2" />
                  <h4 className="text-eastern-blue-900 font-semibold mb-1">Dampak Jangka Panjang</h4>
                  <p className="text-sm text-eastern-blue-700">Risiko penyakit tidak menular di masa dewasa</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-eastern-blue-300 bg-gradient-to-br from-eastern-blue-50 to-white">
              <h3 className="text-2xl text-eastern-blue-900 font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-7 h-7 text-eastern-blue-600" />
                Cara Mencegah Stunting
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "ASI Eksklusif 6 Bulan",
                    desc: "Berikan ASI saja tanpa makanan/minuman lain hingga bayi berusia 6 bulan"
                  },
                  {
                    title: "MPASI Bergizi Seimbang",
                    desc: "Mulai MPASI di usia 6 bulan dengan menu 4 bintang yang bervariasi"
                  },
                  {
                    title: "Pemantauan Pertumbuhan Rutin",
                    desc: "Timbang dan ukur tinggi badan anak secara rutin di posyandu atau puskesmas"
                  },
                  {
                    title: "Sanitasi dan Kebersihan",
                    desc: "Jaga kebersihan makanan, air, dan lingkungan untuk mencegah infeksi"
                  },
                  {
                    title: "Imunisasi Lengkap",
                    desc: "Pastikan anak mendapat imunisasi sesuai jadwal untuk mencegah penyakit"
                  },
                  {
                    title: "Gizi Ibu Hamil",
                    desc: "Penuhi kebutuhan nutrisi sejak masa kehamilan dengan makanan bergizi"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 bg-white p-4 rounded-lg border border-eastern-blue-200">
                    <div className="w-8 h-8 bg-eastern-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="text-eastern-blue-900 font-semibold mb-1">{item.title}</h4>
                      <p className="text-eastern-blue-700">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Menu Sehat Section */}
      <section id="menu-sehat" className="py-20 bg-gradient-to-b from-eastern-blue-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl text-eastern-blue-900 mb-4">
                Menu <span className="text-eastern-blue-600">Baik untuk Anak</span>
              </h2>
              <p className="text-lg text-eastern-blue-700">
                Contoh menu MPASI bergizi dengan prinsip 4 bintang untuk berbagai usia
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  age: "6-8 Bulan",
                  texture: "Bubur Halus",
                  color: "from-eastern-blue-100 to-eastern-blue-200",
                  textColor: "text-eastern-blue-800",
                  menus: [
                    "Bubur beras + ayam + bayam + minyak",
                    "Bubur kentang + ikan + wortel + mentega",
                    "Bubur sagu + telur + labu + minyak kelapa"
                  ]
                },
                {
                  age: "8-10 Bulan",
                  texture: "Makanan Lumat",
                  color: "from-eastern-blue-200 to-eastern-blue-300",
                  textColor: "text-eastern-blue-800",
                  menus: [
                    "Nasi tim + daging sapi + brokoli + alpukat",
                    "Bubur jagung + hati ayam + kacang merah + tomat",
                    "Kentang tumbuk + salmon + wortel + keju"
                  ]
                },
                {
                  age: "10-12 Bulan",
                  texture: "Makanan Cincang",
                  color: "from-eastern-blue-300 to-eastern-blue-400",
                  textColor: "text-eastern-blue-900",
                  menus: [
                    "Nasi + ayam cincang + tahu + sayur bayam",
                    "Mie + bakso ikan + tempe + sawi",
                    "Nasi merah + telur orak-arik + buncis + jagung"
                  ]
                }
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 border-2 border-eastern-blue-200 h-full">
                    <div className={`bg-gradient-to-br ${category.color} rounded-lg p-4 mb-4`}>
                      <h3 className={`text-xl font-bold ${category.textColor} mb-1`}>{category.age}</h3>
                      <p className={`text-sm ${category.textColor}`}>{category.texture}</p>
                    </div>
                    <ul className="space-y-3">
                      {category.menus.map((menu, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-eastern-blue-600 flex-shrink-0 mt-0.5" />
                          <span className="text-eastern-blue-800 text-sm">{menu}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Card className="p-8 border-2 border-eastern-blue-300 bg-white">
              <h3 className="text-2xl text-eastern-blue-900 font-semibold mb-6">Prinsip Menu 4 Bintang</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Karbohidrat",
                    items: ["Nasi", "Kentang", "Ubi", "Jagung", "Pasta"]
                  },
                  {
                    title: "Protein Hewani",
                    items: ["Ayam", "Ikan", "Telur", "Daging", "Hati"]
                  },
                  {
                    title: "Protein Nabati",
                    items: ["Tahu", "Tempe", "Kacang merah", "Edamame"]
                  },
                  {
                    title: "Sayur/Buah",
                    items: ["Bayam", "Wortel", "Brokoli", "Pisang", "Alpukat"]
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-eastern-blue-50 rounded-lg p-4 border border-eastern-blue-200">
                    <div className="w-10 h-10 bg-eastern-blue-600 rounded-full flex items-center justify-center mb-3">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <h4 className="text-eastern-blue-900 font-semibold mb-3">{category.title}</h4>
                    <ul className="space-y-1">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-eastern-blue-700">• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="py-20 bg-gradient-to-br from-eastern-blue-500 to-eastern-blue-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl text-white mb-4">
                Tips <span className="text-eastern-blue-200">Nutrisi</span> Penting
              </h2>
              <p className="text-lg text-eastern-blue-100">
                Kiat praktis untuk memastikan anak mendapat nutrisi optimal
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Clock,
                  title: "Jadwal Makan Teratur",
                  tips: [
                    "Berikan makan di waktu yang sama setiap hari",
                    "Jarak makan utama 3-4 jam",
                    "Camilan di antara waktu makan utama"
                  ]
                },
                {
                  icon: Apple,
                  title: "Variasi Makanan",
                  tips: [
                    "Kenalkan berbagai jenis makanan",
                    "Ganti menu setiap hari",
                    "Kombinasikan warna makanan yang menarik"
                  ]
                },
                {
                  icon: Heart,
                  title: "Porsi Sesuai Usia",
                  tips: [
                    "6-8 bulan: 2-3 sdm per makan",
                    "9-11 bulan: 125ml (1/2 mangkuk)",
                    "12-24 bulan: 250ml (1 mangkuk)"
                  ]
                },
                {
                  icon: Shield,
                  title: "Keamanan Pangan",
                  tips: [
                    "Cuci tangan sebelum menyiapkan makanan",
                    "Masak hingga matang sempurna",
                    "Simpan makanan dengan benar"
                  ]
                }
              ].map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <tip.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl text-white font-semibold">{tip.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {tip.tips.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-eastern-blue-50">
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl text-eastern-blue-900 mb-4">
              Siap Mulai Memberikan <span className="text-eastern-blue-600">MPASI Terbaik?</span>
            </h2>
            <p className="text-lg text-eastern-blue-700 mb-8">
              Gunakan GATA untuk mendapatkan rekomendasi menu MPASI personal yang disesuaikan dengan kebutuhan anak Anda
            </p>
            <Link href="/menu-plan">
              <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-normal px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-eastern-blue-500/50 transition-all duration-300 hover:scale-105">
                Dapatkan Rekomendasi Menu
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

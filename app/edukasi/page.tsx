"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Heart, TrendingDown, Utensils, BookOpen, AlertTriangle, CheckCircle } from "lucide-react"

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 bg-white z-40 border-b border-eastern-blue-100">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700">
            <ChevronLeft size={20} />
            Kembali ke Beranda
          </Link>
        </div>
      </div>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-eastern-blue-500 to-eastern-blue-600 text-white py-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <motion.div
              className="absolute -top-40 -right-40 w-80 h-80 bg-eastern-blue-400 rounded-full opacity-20"
              animate={{ y: [0, 50, 0] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Edukasi Gizi & Pencegahan Stunting</h1>
              <p className="text-xl text-eastern-blue-100 leading-relaxed">
                Memahami pentingnya nutrisi sejak dini adalah investasi terbaik untuk masa depan anak. Pelajari cara
                mencegah stunting melalui pemberian MPASI yang tepat.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Section 1: Apa itu Stunting */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-eastern-blue-900 mb-6">
                  Apa itu <span className="text-eastern-blue-600">Stunting?</span>
                </h2>
                <p className="text-eastern-blue-700 text-lg leading-relaxed mb-6">
                  Stunting adalah gangguan pertumbuhan dan perkembangan anak akibat kekurangan nutrisi dalam waktu lama.
                  Anak dengan stunting memiliki tinggi badan lebih pendek dari standar usia mereka.
                </p>
                <p className="text-eastern-blue-700 text-lg leading-relaxed mb-6">
                  Stunting bukan hanya masalah fisik, tetapi juga mempengaruhi perkembangan otak, kemampuan belajar, dan
                  produktivitas anak di masa depan.
                </p>
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <p className="text-red-700 font-semibold">⚠️ Fakta Penting</p>
                  <p className="text-red-600 text-sm mt-2">
                    Stunting adalah masalah kronis yang sulit diperbaiki setelah usia 2 tahun. Pencegahan sejak awal
                    adalah kunci.
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 rounded-3xl p-8 border-2 border-eastern-blue-200"
              >
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-eastern-blue-900 mb-1">Prevalensi di Indonesia</h4>
                      <p className="text-eastern-blue-700">1 dari 4 anak mengalami stunting</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <TrendingDown className="w-8 h-8 text-orange-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-eastern-blue-900 mb-1">Puncak Kejadian</h4>
                      <p className="text-eastern-blue-700">
                        Terjadi paling banyak di usia 6-24 bulan (1000 hari pertama)
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Heart className="w-8 h-8 text-red-400 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-eastern-blue-900 mb-1">Dampak Jangka Panjang</h4>
                      <p className="text-eastern-blue-700">
                        Terhambatnya pertumbuhan fisik, kemampuan kognitif, dan imunitas tubuh
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Section 2: Penyebab Stunting */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-eastern-blue-900 mb-12 text-center">
              Penyebab <span className="text-eastern-blue-600">Stunting</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Utensils,
                  title: "Gizi Kurang",
                  description: "Asupan kalori, protein, vitamin, dan mineral yang tidak mencukuhi kebutuhan anak",
                },
                {
                  icon: BookOpen,
                  title: "Praktik Pemberian Makan Buruk",
                  description: "Pemberian MPASI yang terlambat, tidak bervariatif, atau tidak higienis",
                },
                {
                  icon: Heart,
                  title: "Infeksi Berulang",
                  description: "Diare, pneumonia, dan penyakit lain yang mengganggu penyerapan nutrisi",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-8 border-2 border-eastern-blue-100 hover:border-eastern-blue-300 transition-all shadow-lg hover:shadow-xl"
                >
                  <item.icon className="w-12 h-12 text-eastern-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-eastern-blue-900 mb-3">{item.title}</h3>
                  <p className="text-eastern-blue-700 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Section 3: Upaya Pencegahan */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20 bg-gradient-to-r from-eastern-blue-50 to-eastern-blue-100 rounded-3xl p-12 border-2 border-eastern-blue-200"
          >
            <h2 className="text-4xl font-bold text-eastern-blue-900 mb-12 text-center">
              Upaya <span className="text-eastern-blue-600">Pencegahan Stunting</span>
            </h2>

            <div className="space-y-8">
              {[
                {
                  title: "1. ASI Eksklusif 6 Bulan Pertama",
                  points: [
                    "Berikan hanya ASI tanpa tambahan apapun",
                    "ASI mengandung semua nutrisi yang dibutuhkan bayi",
                    "Melindungi dari infeksi dan penyakit",
                  ],
                },
                {
                  title: "2. Mulai MPASI Tepat Waktu",
                  points: [
                    "Mulai MPASI pada usia 6 bulan",
                    "Jangan terlalu cepat (<6 bulan) atau terlalu lambat (>6 bulan)",
                    "Transisi gradual dari ASI ke MPASI",
                  ],
                },
                {
                  title: "3. Berikan MPASI Berkualitas & Beragam",
                  points: [
                    "Kombinasi karbohidrat, protein, lemak, vitamin, mineral",
                    "Gunakan pangan lokal yang tersedia",
                    "Buat sendiri lebih baik dari makanan siap saji",
                    "Variasikan warna untuk nutrisi lengkap",
                  ],
                },
                {
                  title: "4. Monitoring Pertumbuhan Rutin",
                  points: [
                    "Ukur tinggi dan berat badan setiap bulan",
                    "Bandingkan dengan standar pertumbuhan (KMS - Kartu Menuju Sehat)",
                    "Konsultasi dengan dokter jika ada kelainan",
                  ],
                },
                {
                  title: "5. Jaga Kebersihan & Higienitas",
                  points: [
                    "Cuci tangan sebelum menyiapkan makanan",
                    "Gunakan air bersih untuk memasak",
                    "Simpan makanan dengan benar",
                    "Hindari kontaminasi bakteri",
                  ],
                },
                {
                  title: "6. Cegah & Tangani Penyakit Infeksi",
                  points: [
                    "Berikan imunisasi lengkap sesuai jadwal",
                    "Ajarkan pola hidup sehat",
                    "Tangani diare & penyakit lain dengan cepat",
                    "Menjaga kebersihan lingkungan",
                  ],
                },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 border-2 border-eastern-blue-300"
                >
                  <h3 className="text-2xl font-bold text-eastern-blue-900 mb-4 flex items-center gap-3">
                    <CheckCircle className="w-7 h-7 text-eastern-blue-600" />
                    {section.title}
                  </h3>
                  <ul className="space-y-3 ml-10">
                    {section.points.map((point, j) => (
                      <li key={j} className="flex gap-3 items-start">
                        <div className="w-2 h-2 rounded-full bg-eastern-blue-500 mt-2 flex-shrink-0"></div>
                        <p className="text-eastern-blue-700">{point}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Section 4: Nutrisi Seimbang */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-eastern-blue-900 mb-12 text-center">
              Kebutuhan Nutrisi <span className="text-eastern-blue-600">Anak 6-24 Bulan</span>
            </h2>

            <div className="overflow-x-auto rounded-3xl border-2 border-eastern-blue-200">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Usia</th>
                    <th className="px-6 py-4 text-left font-bold">Kalori</th>
                    <th className="px-6 py-4 text-left font-bold">Protein</th>
                    <th className="px-6 py-4 text-left font-bold">Lemak</th>
                    <th className="px-6 py-4 text-left font-bold">Karbohidrat</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { age: "6-8 Bulan", cal: "600-700", protein: "10g", fat: "17g", carbs: "82g" },
                    { age: "9-11 Bulan", cal: "750-800", protein: "12g", fat: "20g", carbs: "96g" },
                    { age: "12-23 Bulan", cal: "1000-1100", protein: "15g", fat: "27g", carbs: "130g" },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-eastern-blue-50" : "bg-white"}>
                      <td className="px-6 py-4 font-bold text-eastern-blue-900">{row.age}</td>
                      <td className="px-6 py-4 text-eastern-blue-700">{row.cal} kkal/hari</td>
                      <td className="px-6 py-4 text-eastern-blue-700">{row.protein}</td>
                      <td className="px-6 py-4 text-eastern-blue-700">{row.fat}</td>
                      <td className="px-6 py-4 text-eastern-blue-700">{row.carbs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-eastern-blue-900 mb-8">
              Siap Mulai <span className="text-eastern-blue-600">Perjalanan Sehat?</span>
            </h2>
            <p className="text-eastern-blue-700 text-lg mb-8 max-w-2xl mx-auto">
              Gunakan GATA untuk mendapatkan rekomendasi menu MPASI yang personal dan terukur berdasarkan kebutuhan gizi
              anak Anda.
            </p>
            <Link href="/input-data">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white font-bold px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-eastern-blue-500/50">
                  Mulai Sekarang
                </Button>
              </motion.div>
            </Link>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

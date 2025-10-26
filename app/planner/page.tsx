"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Download, Share2, Edit } from "lucide-react"
import Link from "next/link"

export default function PlannerPage() {
  const menuData = [
    {
      day: "Senin",
      meals: [
        {
          time: "Pagi (08:00)",
          foods: ["Bubur beras putih", "Daging ayam", "Wortel"],
          nutrition: { protein: "8g", carbs: "25g", fat: "5g", calories: "170 kcal" },
        },
        {
          time: "Siang (12:00)",
          foods: ["Nasi putih", "Ikan gabus", "Bayam"],
          nutrition: { protein: "10g", carbs: "30g", fat: "6g", calories: "200 kcal" },
        },
        {
          time: "Sore (15:00)",
          foods: ["Bubur jagung", "Susu formula"],
          nutrition: { protein: "5g", carbs: "20g", fat: "4g", calories: "140 kcal" },
        },
      ],
    },
    {
      day: "Selasa",
      meals: [
        {
          time: "Pagi (08:00)",
          foods: ["Bubur beras merah", "Telur ayam", "Brokoli"],
          nutrition: { protein: "9g", carbs: "25g", fat: "6g", calories: "180 kcal" },
        },
        {
          time: "Siang (12:00)",
          foods: ["Kentang tumbuk", "Daging sapi", "Tomat"],
          nutrition: { protein: "11g", carbs: "28g", fat: "7g", calories: "210 kcal" },
        },
        {
          time: "Sore (15:00)",
          foods: ["Bubur nasi kuning", "Yogurt"],
          nutrition: { protein: "6g", carbs: "22g", fat: "3g", calories: "135 kcal" },
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8"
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
          <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">Rekomendasi Menu MPASI</h1>
          <p className="text-eastern-blue-700 text-lg">
            Menu personal untuk Azka (6 bulan) - Diperbarui: {new Date().toLocaleDateString("id-ID")}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <Link href="/onboarding">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
              <Edit size={18} />
              Edit Data Anak
            </Button>
          </Link>
          <Button
            variant="outline"
            className="flex items-center gap-2 border-eastern-blue-300 text-eastern-blue-600 bg-transparent"
          >
            <Download size={18} />
            Unduh PDF
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 border-eastern-blue-300 text-eastern-blue-600 bg-transparent"
          >
            <Share2 size={18} />
            Bagikan
          </Button>
        </motion.div>

        {/* Menu Cards */}
        <div className="space-y-8">
          {menuData.map((day, dayIndex) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: dayIndex * 0.1 }}
              className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white">{day.day}</h2>
              </div>

              <div className="p-8">
                <div className="space-y-6">
                  {day.meals.map((meal, mealIndex) => (
                    <motion.div
                      key={mealIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: mealIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="border-2 border-eastern-blue-100 rounded-2xl p-6 hover:border-eastern-blue-300 transition-all"
                    >
                      <h3 className="text-lg font-bold text-eastern-blue-900 mb-4">{meal.time}</h3>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-eastern-blue-700 mb-3">Bahan Makanan</h4>
                          <ul className="space-y-2">
                            {meal.foods.map((food, i) => (
                              <li key={i} className="flex items-center gap-2 text-eastern-blue-600">
                                <div className="w-2 h-2 rounded-full bg-eastern-blue-500"></div>
                                {food}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-eastern-blue-700 mb-3">Informasi Nutrisi</h4>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Protein</p>
                              <p className="text-lg font-bold text-eastern-blue-900">{meal.nutrition.protein}</p>
                            </div>
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Karbohidrat</p>
                              <p className="text-lg font-bold text-eastern-blue-900">{meal.nutrition.carbs}</p>
                            </div>
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Lemak</p>
                              <p className="text-lg font-bold text-eastern-blue-900">{meal.nutrition.fat}</p>
                            </div>
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Kalori</p>
                              <p className="text-lg font-bold text-eastern-blue-900">{meal.nutrition.calories}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 rounded-3xl p-8 border-2 border-eastern-blue-200"
        >
          <h3 className="text-2xl font-bold text-eastern-blue-900 mb-6">💡 Tips Pemberian MPASI</h3>
          <ul className="space-y-4">
            {[
              "Mulai dengan porsi kecil (2-3 sendok) dan tingkatkan secara bertahap",
              "Berikan makanan baru satu per satu dengan jarak 3-5 hari untuk deteksi alergi",
              "Variasikan warna dan tekstur makanan untuk nutrisi yang lengkap",
              "Pastikan anak dalam kondisi sehat saat memberikan makanan baru",
              "Jangan tambahkan garam atau gula pada MPASI anak di awal",
            ].map((tip, i) => (
              <li key={i} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-eastern-blue-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <span className="text-eastern-blue-700">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

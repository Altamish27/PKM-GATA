"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Download, Share2, Edit, RefreshCw } from "lucide-react"
import Link from "next/link"
import { MenuPlanResponse, MealPlan } from "@/lib/api"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function PlannerPage() {
  const [menuData, setMenuData] = useState<MenuPlanResponse | null>(null)
  const [childData, setChildData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [regenerating, setRegenerating] = useState(false)

  useEffect(() => {
    loadMenuData()
  }, [])

  const loadMenuData = () => {
    try {
      const storedMenuPlan = localStorage.getItem('currentMenuPlan')
      const storedChildData = localStorage.getItem('currentChildData')
      
      if (storedMenuPlan) {
        setMenuData(JSON.parse(storedMenuPlan))
      }
      
      if (storedChildData) {
        setChildData(JSON.parse(storedChildData))
      }
    } catch (error) {
      console.error('Error loading menu data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = async () => {
    setRegenerating(true)
    // Redirect to onboarding for regeneration
    window.location.href = "/onboarding"
  }

  const formatNutritionValue = (value: number | undefined) => {
    return value ? `${value.toFixed(1)}g` : 'N/A'
  }

  const formatCalories = (value: number | undefined) => {
    return value ? `${Math.round(value)} kcal` : 'N/A'
  }

  const getDayName = (dayNumber: number) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
    const today = new Date().getDay()
    const targetDay = (today + dayNumber - 1) % 7
    return days[targetDay]
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center h-64">
            <LoadingSpinner message="Memuat menu MPASI..." />
          </div>
        </div>
      </div>
    )
  }

  if (!menuData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-eastern-blue-900 mb-4">Menu MPASI Tidak Ditemukan</h1>
            <p className="text-eastern-blue-700 mb-6">Silakan buat menu terlebih dahulu melalui onboarding</p>
            <Link href="/onboarding">
              <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                Buat Menu MPASI
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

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
            Menu personal untuk {childData?.childName || 'Si Kecil'} ({menuData.user_profile.umur_bulan} bulan) - 
            Diperbarui: {new Date().toLocaleDateString("id-ID")}
          </p>
        </motion.div>

        {/* Nutritional Requirements */}
        {menuData.kebutuhan_gizi && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-eastern-blue-900 mb-6">Kebutuhan Gizi Harian</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-eastern-blue-50 p-4 rounded-xl text-center">
                <p className="text-eastern-blue-600 text-sm uppercase tracking-wider">Energi</p>
                <p className="text-2xl font-bold text-eastern-blue-900">{menuData.kebutuhan_gizi.energi} kcal</p>
              </div>
              <div className="bg-eastern-blue-50 p-4 rounded-xl text-center">
                <p className="text-eastern-blue-600 text-sm uppercase tracking-wider">Protein</p>
                <p className="text-2xl font-bold text-eastern-blue-900">{menuData.kebutuhan_gizi.protein}g</p>
              </div>
              <div className="bg-eastern-blue-50 p-4 rounded-xl text-center">
                <p className="text-eastern-blue-600 text-sm uppercase tracking-wider">Lemak</p>
                <p className="text-2xl font-bold text-eastern-blue-900">{menuData.kebutuhan_gizi.lemak}g</p>
              </div>
              <div className="bg-eastern-blue-50 p-4 rounded-xl text-center">
                <p className="text-eastern-blue-600 text-sm uppercase tracking-wider">Kalsium</p>
                <p className="text-2xl font-bold text-eastern-blue-900">{menuData.kebutuhan_gizi.kalsium}mg</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <Link href="/onboarding">
            <Button className="flex items-center gap-2 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
              <Edit size={18} />
              Edit Data Anak
            </Button>
          </Link>
          <Button
            onClick={handleRegenerate}
            disabled={regenerating}
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white"
          >
            {regenerating ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <RefreshCw size={18} />
            )}
            {regenerating ? 'Regenerating...' : 'Generate Ulang'}
          </Button>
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
          {menuData.menu_plan?.map((day, dayIndex) => (
            <motion.div
              key={day.hari}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: dayIndex * 0.1 }}
              className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
                <h2 className="text-2xl font-bold text-white">
                  {getDayName(day.hari)} - Hari {day.hari}
                </h2>
                {day.total_kalori && (
                  <p className="text-eastern-blue-100">Total: {Math.round(day.total_kalori)} kcal</p>
                )}
              </div>

              <div className="p-8">
                <div className="space-y-6">
                  {[
                    { meal: day.pagi, title: "Pagi (06:00 - 08:00)" },
                    { meal: day.selingan_pagi, title: "Selingan Pagi (09:00 - 10:00)" },
                    { meal: day.siang, title: "Siang (11:00 - 13:00)" },
                    { meal: day.selingan_sore, title: "Selingan Sore (15:00 - 16:00)" },
                    { meal: day.malam, title: "Malam (18:00 - 19:00)" }
                  ].map((mealTime, mealIndex) => (
                    <motion.div
                      key={mealIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: mealIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="border-2 border-eastern-blue-100 rounded-2xl p-6 hover:border-eastern-blue-300 transition-all"
                    >
                      <h3 className="text-lg font-bold text-eastern-blue-900 mb-4">{mealTime.title}</h3>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-eastern-blue-700 mb-3">Menu & Bahan</h4>
                          <div className="space-y-2">
                            <p className="font-bold text-eastern-blue-900">{mealTime.meal.menu}</p>
                            <ul className="space-y-1">
                              {mealTime.meal.bahan?.map((ingredient, i) => (
                                <li key={i} className="flex items-center gap-2 text-eastern-blue-600">
                                  <div className="w-2 h-2 rounded-full bg-eastern-blue-500"></div>
                                  {ingredient}
                                </li>
                              ))}
                            </ul>
                            {mealTime.meal.porsi && (
                              <p className="text-sm text-eastern-blue-600 mt-2">
                                <strong>Porsi:</strong> {mealTime.meal.porsi}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-eastern-blue-700 mb-3">Informasi Nutrisi</h4>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Protein</p>
                              <p className="text-lg font-bold text-eastern-blue-900">
                                {formatNutritionValue(mealTime.meal.protein)}
                              </p>
                            </div>
                            <div className="bg-eastern-blue-50 p-3 rounded-lg">
                              <p className="text-xs text-eastern-blue-600 uppercase tracking-wider">Kalori</p>
                              <p className="text-lg font-bold text-eastern-blue-900">
                                {formatCalories(mealTime.meal.kalori)}
                              </p>
                            </div>
                          </div>
                          
                          {mealTime.meal.cara_membuat && (
                            <div className="mt-4">
                              <h5 className="font-semibold text-eastern-blue-700 mb-2">Cara Membuat:</h5>
                              <p className="text-sm text-eastern-blue-600">{mealTime.meal.cara_membuat}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {day.catatan && (
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                    <h4 className="font-semibold text-yellow-800 mb-2">Catatan Hari Ini:</h4>
                    <p className="text-yellow-700 text-sm">{day.catatan}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* General Recommendations */}
        {menuData.rekomendasi_umum && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 rounded-3xl p-8 border-2 border-eastern-blue-200"
          >
            <h3 className="text-2xl font-bold text-eastern-blue-900 mb-6">💡 Rekomendasi Umum</h3>
            <div className="prose prose-blue max-w-none">
              <p className="text-eastern-blue-700 leading-relaxed">{menuData.rekomendasi_umum}</p>
            </div>
          </motion.div>
        )}

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 border-2 border-green-200"
        >
          <h3 className="text-2xl font-bold text-green-900 mb-6">🌟 Tips Pemberian MPASI</h3>
          <ul className="space-y-4">
            {[
              "Mulai dengan porsi kecil (2-3 sendok) dan tingkatkan secara bertahap",
              "Berikan makanan baru satu per satu dengan jarak 3-5 hari untuk deteksi alergi",
              "Variasikan warna dan tekstur makanan untuk nutrisi yang lengkap",
              "Pastikan anak dalam kondisi sehat saat memberikan makanan baru",
              "Jangan tambahkan garam atau gula pada MPASI anak di bawah 1 tahun",
              "Perhatikan tanda-tanda kenyang pada anak dan jangan memaksa makan"
            ].map((tip, i) => (
              <li key={i} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <span className="text-green-700">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

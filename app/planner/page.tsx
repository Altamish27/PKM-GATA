"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  ChevronLeft, 
  Download, 
  Share2, 
  Edit, 
  RefreshCw,
  Clock,
  Flame,
  Beef,
  Wheat,
  Droplet,
  ChefHat,
  ShoppingCart,
  Info,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  Utensils,
  Apple,
  Coffee,
  Sun,
  Sunset,
  Moon
} from "lucide-react"
import Link from "next/link"
import { MenuPlanResponse, MealPlan } from "@/lib/api"
import { LoadingSpinner } from "@/components/loading-spinner"
import { NutritionChart } from "@/components/nutrition-chart"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

// Safe localStorage access
const safeLocalStorage = {
  getItem: (key: string) => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(key)
    }
    return null
  },
  setItem: (key: string, value: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, value)
    }
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key)
    }
  }
}

// Type for new API response format
interface DailyRecommendation {
  breakfast?: MealDetail
  morning_snack?: MealDetail
  lunch?: MealDetail
  afternoon_snack?: MealDetail
  dinner?: MealDetail
  daily_summary?: DailySummary
  recommendation?: string
}

interface MealDetail {
  time: string
  menu_name: string
  ingredients: string[]
  portion: string
  instructions: string[]
  nutrition: NutritionInfo
}

interface NutritionInfo {
  energy_kcal: number
  protein_g: number
  carbs_g: number
  fat_g: number
}

interface DailySummary {
  total_energy_kcal: number
  total_protein_g: number
  total_carbs_g: number
  total_fat_g: number
  akg_requirement: string
  akg_compliance: string
}

export default function PlannerPage() {
  const [menuData, setMenuData] = useState<any>(null)
  const [childData, setChildData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [regenerating, setRegenerating] = useState(false)
  const [selectedMeal, setSelectedMeal] = useState<MealDetail | null>(null)
  const [expandedDay, setExpandedDay] = useState<number | null>(1)

  useEffect(() => {
    loadMenuData()
  }, [])

  const loadMenuData = () => {
    try {
      const storedMenuPlan = safeLocalStorage.getItem('currentMenuPlan')
      const storedChildData = safeLocalStorage.getItem('currentChildData')
      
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

  const getMealIcon = (mealType: string) => {
    switch(mealType) {
      case 'breakfast': return <Sun className="w-6 h-6" />
      case 'morning_snack': return <Coffee className="w-6 h-6" />
      case 'lunch': return <Utensils className="w-6 h-6" />
      case 'afternoon_snack': return <Apple className="w-6 h-6" />
      case 'dinner': return <Moon className="w-6 h-6" />
      default: return <ChefHat className="w-6 h-6" />
    }
  }

  const getMealTitle = (mealType: string) => {
    const titles: { [key: string]: string } = {
      'breakfast': 'Sarapan',
      'morning_snack': 'Snack Pagi',
      'lunch': 'Makan Siang',
      'afternoon_snack': 'Snack Sore',
      'dinner': 'Makan Malam'
    }
    return titles[mealType] || mealType
  }

  const getMealColor = (mealType: string) => {
    const colors: { [key: string]: string } = {
      'breakfast': 'from-yellow-400 to-orange-400',
      'morning_snack': 'from-green-400 to-teal-400',
      'lunch': 'from-blue-400 to-indigo-400',
      'afternoon_snack': 'from-pink-400 to-rose-400',
      'dinner': 'from-purple-400 to-indigo-500'
    }
    return colors[mealType] || 'from-gray-400 to-gray-500'
  }

  // Check if using new API format (Ragny's API)
  const isNewFormat = menuData?.status === 'success' && menuData?.data?.breakfast !== undefined

  const renderNewFormatMenu = (dayData: DailyRecommendation, dayIndex: number) => {
    const meals = [
      { key: 'breakfast', data: dayData.breakfast },
      { key: 'morning_snack', data: dayData.morning_snack },
      { key: 'lunch', data: dayData.lunch },
      { key: 'afternoon_snack', data: dayData.afternoon_snack },
      { key: 'dinner', data: dayData.dinner }
    ].filter(meal => meal.data)

    return (
      <motion.div
        key={dayIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: dayIndex * 0.1 }}
        className="bg-white rounded-3xl shadow-2xl border-2 border-eastern-blue-100 overflow-hidden hover:shadow-3xl transition-shadow"
      >
        {/* Header */}
        <div 
          className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6 cursor-pointer hover:from-eastern-blue-600 hover:to-eastern-blue-700 transition-all"
          onClick={() => setExpandedDay(expandedDay === dayIndex ? null : dayIndex)}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Hari {dayIndex + 1}
              </h2>
              {dayData.daily_summary && (
                <p className="text-eastern-blue-100 text-sm">
                  Total: {dayData.daily_summary.total_energy_kcal.toFixed(0)} kcal
                </p>
              )}
            </div>
            <motion.div
              animate={{ rotate: expandedDay === dayIndex ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft className="w-6 h-6 text-white rotate-[-90deg]" />
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {expandedDay === dayIndex && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-8">
                {/* Daily Summary */}
                {dayData.daily_summary && (
                  <div className="mb-8 bg-gradient-to-br from-eastern-blue-50 to-blue-50 rounded-2xl p-6 border border-eastern-blue-200">
                    <h3 className="text-lg font-bold text-eastern-blue-900 mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Ringkasan Nutrisi Harian
                    </h3>
                    
                    {/* Use the new NutritionChart component */}
                    <NutritionChart
                      energy={dayData.daily_summary.total_energy_kcal}
                      protein={dayData.daily_summary.total_protein_g}
                      carbs={dayData.daily_summary.total_carbs_g}
                      fat={dayData.daily_summary.total_fat_g}
                      targetEnergy={200}
                      targetProtein={10}
                      className="mb-4"
                    />
                    
                    <div className="space-y-3">
                      <div className="p-4 bg-white rounded-xl border border-blue-200">
                        <p className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                          <Info className="w-4 h-4" />
                          Kebutuhan AKG:
                        </p>
                        <p className="text-sm text-blue-700">{dayData.daily_summary.akg_requirement}</p>
                      </div>
                      <div className="p-4 bg-white rounded-xl border border-green-200">
                        <p className="text-sm font-semibold text-green-900 mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Kesesuaian Menu:
                        </p>
                        <p className="text-sm text-green-700">{dayData.daily_summary.akg_compliance}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Meals */}
                <div className="space-y-6">
                  {meals.map((meal, mealIndex) => meal.data && (
                    <motion.div
                      key={meal.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: mealIndex * 0.1 }}
                      className="border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-eastern-blue-300 transition-all hover:shadow-lg"
                    >
                      {/* Meal Header */}
                      <div className={`bg-gradient-to-r ${getMealColor(meal.key)} px-6 py-4`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
                              {getMealIcon(meal.key)}
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-white">
                                {getMealTitle(meal.key)}
                              </h4>
                              <p className="text-white/90 text-sm flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {meal.data.time}
                              </p>
                            </div>
                          </div>
                          <Button
                            onClick={() => meal.data && setSelectedMeal(meal.data)}
                            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-0"
                            size="sm"
                          >
                            <Info className="w-4 h-4 mr-1" />
                            Detail
                          </Button>
                        </div>
                      </div>

                      {/* Meal Content */}
                      <div className="p-6">
                        <h5 className="text-xl font-bold text-gray-900 mb-4">
                          {meal.data.menu_name}
                        </h5>

                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Ingredients */}
                          <div>
                            <h6 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                              <ShoppingCart className="w-5 h-5 text-eastern-blue-600" />
                              Bahan-bahan:
                            </h6>
                            <ul className="space-y-2">
                              {meal.data.ingredients.map((ingredient, i) => (
                                <li key={i} className="flex items-start gap-2 text-gray-600">
                                  <div className="w-2 h-2 rounded-full bg-eastern-blue-500 mt-2 flex-shrink-0"></div>
                                  <span className="text-sm">{ingredient}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm text-gray-600">
                                <strong className="text-gray-800">Porsi:</strong> {meal.data.portion}
                              </p>
                            </div>
                          </div>

                          {/* Nutrition */}
                          <div>
                            <h6 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                              <Flame className="w-5 h-5 text-orange-600" />
                              Informasi Nutrisi:
                            </h6>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 rounded-xl border border-orange-200">
                                <p className="text-xs text-orange-600 uppercase tracking-wider mb-1">Energi</p>
                                <p className="text-2xl font-bold text-orange-900">
                                  {meal.data.nutrition.energy_kcal.toFixed(1)}
                                </p>
                                <p className="text-xs text-orange-600">kcal</p>
                              </div>
                              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-xl border border-red-200">
                                <p className="text-xs text-red-600 uppercase tracking-wider mb-1">Protein</p>
                                <p className="text-2xl font-bold text-red-900">
                                  {meal.data.nutrition.protein_g.toFixed(1)}
                                </p>
                                <p className="text-xs text-red-600">gram</p>
                              </div>
                              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-4 rounded-xl border border-yellow-200">
                                <p className="text-xs text-yellow-700 uppercase tracking-wider mb-1">Karbo</p>
                                <p className="text-2xl font-bold text-yellow-900">
                                  {meal.data.nutrition.carbs_g.toFixed(1)}
                                </p>
                                <p className="text-xs text-yellow-700">gram</p>
                              </div>
                              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                                <p className="text-xs text-blue-600 uppercase tracking-wider mb-1">Lemak</p>
                                <p className="text-2xl font-bold text-blue-900">
                                  {meal.data.nutrition.fat_g.toFixed(1)}
                                </p>
                                <p className="text-xs text-blue-600">gram</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Day Recommendation */}
                {dayData.recommendation && (
                  <div className="mt-8 p-6 bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-2xl">
                    <h4 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Rekomendasi Hari Ini:
                    </h4>
                    <p className="text-amber-800 text-sm leading-relaxed">{dayData.recommendation}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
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
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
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

  // Render new format with single day recommendation
  if (isNewFormat) {
    const dayData = menuData.data as DailyRecommendation
    
    return (
      <>
        {/* Modal for meal details */}
        <AnimatePresence>
          {selectedMeal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedMeal(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6 rounded-t-3xl">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">{selectedMeal.menu_name}</h3>
                    <button
                      onClick={() => setSelectedMeal(null)}
                      className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                      <ChefHat className="w-6 h-6 text-eastern-blue-600" />
                      Cara Membuat:
                    </h4>
                    <ol className="space-y-3">
                      {selectedMeal.instructions.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <div className="bg-eastern-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {i + 1}
                          </div>
                          <p className="text-gray-700 pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-2 gap-4 p-6 bg-gray-50 rounded-2xl">
                    <div className="text-center">
                      <Clock className="w-8 h-8 text-eastern-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Waktu</p>
                      <p className="font-bold text-gray-900">{selectedMeal.time}</p>
                    </div>
                    <div className="text-center">
                      <Utensils className="w-8 h-8 text-eastern-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Porsi</p>
                      <p className="font-bold text-gray-900">{selectedMeal.portion}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
          <div className="container mx-auto max-w-6xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8 transition-colors"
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
              <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">
                🍽️ Rekomendasi Menu MPASI
              </h1>
              <p className="text-eastern-blue-700 text-lg">
                Menu personal untuk {childData?.childName || 'Si Kecil'} - 
                Diperbarui: {new Date().toLocaleDateString("id-ID", { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <Link href="/onboarding">
                <Button className="flex items-center gap-2 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:from-eastern-blue-600 hover:to-eastern-blue-700 shadow-lg">
                  <Edit size={18} />
                  Edit Data Anak
                </Button>
              </Link>
              <Button
                onClick={handleRegenerate}
                disabled={regenerating}
                className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg"
              >
                {regenerating ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <RefreshCw size={18} />
                )}
                {regenerating ? 'Membuat Menu Baru...' : 'Generate Ulang'}
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 border-eastern-blue-300 text-eastern-blue-600 bg-white hover:bg-eastern-blue-50 shadow-md"
              >
                <Download size={18} />
                Unduh PDF
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 border-eastern-blue-300 text-eastern-blue-600 bg-white hover:bg-eastern-blue-50 shadow-md"
              >
                <Share2 size={18} />
                Bagikan
              </Button>
            </motion.div>

            {/* Render single day recommendation */}
            <div className="space-y-8">
              {renderNewFormatMenu(dayData, 0)}
            </div>

            {/* Tips Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border-2 border-green-200 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center gap-2">
                🌟 Tips Pemberian MPASI
              </h3>
              <ul className="grid md:grid-cols-2 gap-4">
                {[
                  "Mulai dengan porsi kecil (2-3 sendok) dan tingkatkan secara bertahap",
                  "Berikan makanan baru satu per satu dengan jarak 3-5 hari untuk deteksi alergi",
                  "Variasikan warna dan tekstur makanan untuk nutrisi yang lengkap",
                  "Pastikan anak dalam kondisi sehat saat memberikan makanan baru",
                  "Jangan tambahkan garam atau gula pada MPASI anak di bawah 1 tahun",
                  "Perhatikan tanda-tanda kenyang pada anak dan jangan memaksa makan"
                ].map((tip, i) => (
                  <li key={i} className="flex gap-3 items-start bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-green-800">{tip}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </>
    )
  }

  // Render old format (existing code)
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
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
          {menuData.menu_plan?.map((day: any, dayIndex: number) => (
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
                              {mealTime.meal.bahan?.map((ingredient: string, i: number) => (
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

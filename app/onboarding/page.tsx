"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, AlertCircle } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { createChild, updateChild, Child, getChildren } from "@/lib/supabase"
import { MenuGenerationLoading } from "@/components/loading-spinner"
import { generateMenuPlan, childToUserProfile, MenuPlanRequest, calculateAgeInMonths } from "@/lib/api"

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

export default function OnboardingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600"></div>
          </div>
        </div>
      </div>
    }>
      <OnboardingContent />
    </Suspense>
  )
}

function OnboardingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, loading: authLoading } = useAuth()
  const [step, setStep] = useState(1)
  const [saving, setSaving] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [generationMessage, setGenerationMessage] = useState("")
  const [generationSuccess, setGenerationSuccess] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [childId, setChildId] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    childName: "",
    childAge: "",
    childWeight: "",
    childHeight: "",
    childGender: "laki-laki" as "laki-laki" | "perempuan",
    allergies: [] as string[],
    localFoods: [] as string[],
     region: "Pesisir",
  })

  useEffect(() => {
    if (authLoading) return
    
    const childIdParam = searchParams.get('childId')
    if (childIdParam && user) {
      setChildId(childIdParam)
      setIsEditing(true)
      loadChildData(childIdParam)
    }
  }, [searchParams, user, authLoading])

  const loadChildData = async (id: string) => {
    if (!user) return
    
    try {
      const { data: children, error } = await getChildren(user.id)
      if (error) throw error
      
      const child = children?.find(c => c.id === id)
      if (child) {
        const ageInMonths = calculateAgeInMonths(child.birth_date)
        setFormData({
          childName: child.name,
          childAge: ageInMonths.toString(),
          childWeight: child.weight?.toString() || "",
          childHeight: child.height?.toString() || "",
          childGender: child.gender || "laki-laki",
          allergies: child.allergies || [],
          localFoods: [], // Default empty, user can select again
          region: child.region || "Pesisir",
        })
      }
    } catch (error) {
      console.error('Error loading child data:', error)
    }
  }

  const allergyOptions = ["Telur", "Kacang", "Susu", "Kedelai", "Gandum", "Ikan", "Udang", "Kacang Pohon"]
  const localFoodOptions = ["Nasi", "Jagung", "Ubi Jalar", "Daging", "Ayam", "Ikan", "Sayur Mayur", "Buah-buahan"]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAllergyToggle = (allergy: string) => {
    setFormData((prev) => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter((a) => a !== allergy)
        : [...prev.allergies, allergy],
    }))
  }

  const handleLocalFoodToggle = (food: string) => {
    setFormData((prev) => ({
      ...prev,
      localFoods: prev.localFoods.includes(food)
        ? prev.localFoods.filter((f) => f !== food)
        : [...prev.localFoods, food],
    }))
  }

  const calculateBirthDate = (ageInMonths: number) => {
    const today = new Date()
    const birthDate = new Date()
    birthDate.setMonth(today.getMonth() - ageInMonths)
    return birthDate.toISOString().split('T')[0]
  }

  const saveChildData = async () => {
    if (!user) return null

    setSaving(true)
    try {
      const childData: Omit<Child, 'id' | 'created_at' | 'updated_at'> = {
        profile_id: user.id,
        name: formData.childName,
        birth_date: calculateBirthDate(parseInt(formData.childAge)),
        gender: formData.childGender,
        weight: formData.childWeight ? parseFloat(formData.childWeight) : null,
        height: formData.childHeight ? parseInt(formData.childHeight) : null,
        allergies: formData.allergies.length > 0 ? formData.allergies : null,
        region: formData.region,
        age: parseInt(formData.childAge)
      }

      let result
      if (isEditing && childId) {
        result = await updateChild(childId, childData)
      } else {
        result = await createChild(childData)
      }
      
      const { data, error } = result
      
      if (error) {
        console.error('Error saving child data:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error saving child data:', error)
      throw error
    } finally {
      setSaving(false)
    }
  }

  const generateMenu = async () => {
    setGenerating(true)
    setGenerationProgress(0)
    setGenerationSuccess(false)
    setGenerationMessage("Mempersiapkan data anak...")

    try {
      // Initial preparation
      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(10)
      setGenerationMessage("Menganalisis profil kesehatan anak...")

      // Prepare user profile for API
      const userProfile = childToUserProfile(
        parseInt(formData.childAge),
        formData.childWeight ? parseFloat(formData.childWeight) : null,
        formData.childHeight ? parseInt(formData.childHeight) : null,
        formData.allergies.length > 0 ? formData.allergies : null,
        formData.childGender,
        formData.region
      )

      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(20)
      setGenerationMessage("Menghitung kebutuhan nutrisi harian...")

      const request: MenuPlanRequest = {
        user_profile: userProfile,
        jumlah_hari: 7,
        preferensi_tambahan: `Makanan lokal tersedia: ${formData.localFoods.join(', ')}`
      }

      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(35)
      setGenerationMessage("Menghubungi AI untuk rekomendasi menu...")

      // Start API call with progress simulation
      const menuPlanPromise = generateMenuPlan(request)
      
      // Simulate progress during API call
      const progressSteps = [
        { progress: 50, message: "Menganalisis bahan makanan lokal...", delay: 1000 },
        { progress: 65, message: "Menyusun kombinasi menu bergizi...", delay: 1500 },
        { progress: 75, message: "Menghitung nilai nutrisi...", delay: 1200 },
        { progress: 85, message: "Memvalidasi menu dengan standar MPASI...", delay: 1000 },
        { progress: 95, message: "Finalisasi rekomendasi menu...", delay: 800 }
      ]

      // Run progress updates alongside API call
      const progressPromise = (async () => {
        for (const step of progressSteps) {
          await new Promise(resolve => setTimeout(resolve, step.delay))
          setGenerationProgress(step.progress)
          setGenerationMessage(step.message)
        }
      })()

      // Wait for API to complete
      const menuPlan = await menuPlanPromise
      
      // Wait for progress animation to catch up if API is faster
      await progressPromise
      
      setGenerationProgress(100)
      setGenerationSuccess(true)
      setGenerationMessage("Menu MPASI berhasil dibuat! 🎉")
      
      // Store menu plan in localStorage
      safeLocalStorage.setItem('currentMenuPlan', JSON.stringify(menuPlan))
      safeLocalStorage.setItem('currentChildData', JSON.stringify(formData))

      // Show success state for a moment before redirect
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      router.push("/planner")
    } catch (error) {
      console.error('Error generating menu:', error)
      setGenerating(false)
      
      // Show user-friendly error message
      const errorMessage = error instanceof Error 
        ? `Terjadi kesalahan: ${error.message}` 
        : 'Terjadi kesalahan saat membuat menu. Silakan coba lagi.'
      
      alert(errorMessage)
    }
  }

  const handleNext = async () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      try {
        // If user is logged in, save to database
        if (user) {
          await saveChildData()
        }
        
        // Generate menu regardless of login status
        await generateMenu()
      } catch (error) {
        console.error('Error in final step:', error)
        alert('Terjadi kesalahan. Silakan coba lagi.')
      }
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.childName.trim() !== ""
      case 2:
        return formData.childAge !== "" && formData.childWeight !== "" && formData.childHeight !== ""
      case 3:
        return true
      case 4:
        return formData.localFoods.length > 0
      default:
        return false
    }
  }

  return (
    <>
      <MenuGenerationLoading 
        isVisible={generating} 
        progress={generationProgress}
        message={generationMessage}
        isSuccess={generationSuccess}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        <div className="container mx-auto max-w-2xl">
          <Link
            href={isEditing ? "/dashboard" : "/"}
            className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8"
          >
            <ChevronLeft size={20} />
            {isEditing ? 'Kembali ke Dashboard' : 'Kembali ke Beranda'}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-eastern-blue-100"
          >
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-4">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      step >= i
                        ? "bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white shadow-lg"
                        : "bg-eastern-blue-100 text-eastern-blue-600"
                    }`}
                    animate={{ scale: step === i ? 1.1 : 1 }}
                  >
                    {i}
                  </motion.div>
                ))}
              </div>
              <div className="w-full bg-eastern-blue-100 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 h-2 rounded-full"
                  animate={{ width: `${(step / 4) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Step Content */}
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-eastern-blue-900">Nama Anak Anda</h2>
                  <p className="text-eastern-blue-700">Masukkan nama lengkap anak untuk personalisasi pengalaman</p>
                  <input
                    type="text"
                    name="childName"
                    value={formData.childName}
                    onChange={handleInputChange}
                    placeholder="Masukkan nama anak..."
                    className="w-full px-6 py-4 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50 transition-all"
                  />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-eastern-blue-900">Data Kesehatan Anak</h2>
                  <p className="text-eastern-blue-700">Masukkan informasi kesehatan anak untuk rekomendasi yang akurat</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Usia (bulan)</label>
                      <input
                        type="number"
                        name="childAge"
                        value={formData.childAge}
                        onChange={handleInputChange}
                        placeholder="Contoh: 6"
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Jenis Kelamin</label>
                      <select
                        name="childGender"
                        value={formData.childGender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      >
                        <option value="laki-laki">Laki-laki</option>
                        <option value="perempuan">Perempuan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Berat (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        name="childWeight"
                        value={formData.childWeight}
                        onChange={handleInputChange}
                        placeholder="Contoh: 7.5"
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Tinggi (cm)</label>
                      <input
                        type="number"
                        name="childHeight"
                        value={formData.childHeight}
                        onChange={handleInputChange}
                        placeholder="Contoh: 65"
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-eastern-blue-900 mb-3">Tipe Daerah Tempat Tinggal</label>
                    <div className="space-y-3">
                      <label className="flex items-center p-3 border-2 border-eastern-blue-200 rounded-lg cursor-pointer hover:bg-eastern-blue-50">
                        <input
                          type="radio"
                          name="region"
                          value="Pesisir"
                          checked={formData.region === 'Pesisir' || formData.region === 'pesisir'}
                          onChange={(e) => setFormData(prev => ({ ...prev, region: e.target.value }))}
                          className="w-4 h-4 text-eastern-blue-600 cursor-pointer"
                        />
                        <span className="ml-3 text-lg">🌊</span>
                        <div className="ml-2">
                          <span className="font-semibold text-eastern-blue-900">Pesisir</span>
                          <span className="text-sm text-eastern-blue-600 ml-2">- Daerah dekat laut/pantai</span>
                        </div>
                      </label>
                      
                      <label className="flex items-center p-3 border-2 border-eastern-blue-200 rounded-lg cursor-pointer hover:bg-eastern-blue-50">
                        <input
                          type="radio"
                          name="region"
                          value="Pegunungan"
                          checked={formData.region === 'Pegunungan' || formData.region === 'pegunungan'}
                          onChange={(e) => setFormData(prev => ({ ...prev, region: e.target.value }))}
                          className="w-4 h-4 text-eastern-blue-600 cursor-pointer"
                        />
                        <span className="ml-3 text-lg">⛰️</span>
                        <div className="ml-2">
                          <span className="font-semibold text-eastern-blue-900">Pegunungan</span>
                          <span className="text-sm text-eastern-blue-600 ml-2">- Daerah dataran tinggi</span>
                        </div>
                      </label>
                    </div>
                    <p className="text-xs text-eastern-blue-600 mt-2">Pilih salah satu tipe daerah untuk rekomendasi bahan makanan yang sesuai</p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-eastern-blue-900">Alergi Anak</h2>
                  <p className="text-eastern-blue-700">Tandai alergi atau makanan yang tidak cocok untuk anak</p>

                  <div className="space-y-3">
                    {allergyOptions.map((allergy) => (
                      <motion.label
                        key={allergy}
                        className="flex items-center p-4 border-2 border-eastern-blue-200 rounded-xl cursor-pointer hover:bg-eastern-blue-50 transition-all"
                        whileHover={{ scale: 1.02 }}
                      >
                        <input
                          type="checkbox"
                          checked={formData.allergies.includes(allergy)}
                          onChange={() => handleAllergyToggle(allergy)}
                          className="w-5 h-5 rounded text-eastern-blue-600 cursor-pointer"
                        />
                        <span className="ml-3 font-semibold text-eastern-blue-900">{allergy}</span>
                      </motion.label>
                    ))}
                  </div>

                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-yellow-800">
                      Jika tidak ada alergi yang diketahui, Anda dapat melanjutkan tanpa memilih
                    </p>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-eastern-blue-900">Pangan Lokal Tersedia</h2>
                  <p className="text-eastern-blue-700">
                    Pilih pangan lokal yang tersedia di daerah Anda untuk rekomendasi menu yang sesuai
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {localFoodOptions.map((food) => (
                      <motion.button
                        key={food}
                        onClick={() => handleLocalFoodToggle(food)}
                        className={`p-4 rounded-xl border-2 transition-all font-semibold text-sm ${
                          formData.localFoods.includes(food)
                            ? "bg-gradient-to-br from-eastern-blue-500 to-eastern-blue-600 text-white border-eastern-blue-600 shadow-lg"
                            : "bg-white text-eastern-blue-900 border-eastern-blue-200 hover:border-eastern-blue-400"
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {food}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-12">
              <Button
                onClick={handleBack}
                disabled={step === 1}
                variant="outline"
                className="flex-1 py-3 border-eastern-blue-300 text-eastern-blue-600 hover:bg-eastern-blue-50 disabled:opacity-50 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>
              <Button
                onClick={handleNext}
                disabled={!isStepValid() || saving}
                className="flex-1 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white py-3 disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Menyimpan...
                  </>
                ) : step === 4 ? (
                  "Buat Menu MPASI"
                ) : (
                  <>
                    Lanjutkan
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

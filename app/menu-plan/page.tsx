"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, Baby, Plus, ArrowRight, ChevronRight, AlertCircle, Clock, Utensils, Scale, Zap } from "lucide-react"
import { useAuth } from '@/hooks/use-auth'
import { getChildren, Child } from '@/lib/supabase'

interface GuestData {
  motherName: string
  childName: string
  childAge: string
  childWeight: string
  childHeight: string
  allergies: string[]
  region: string
}

interface MenuItem {
  name: string
  ingredients: string[]
  nutrition: {
    calories: number
    protein: number
    carbs: number
    fat: number
    fiber: number
  }
  preparation: string
  tips: string
}

interface DailyMenu {
  breakfast: MenuItem
  snack1: MenuItem
  lunch: MenuItem
  snack2: MenuItem
  dinner: MenuItem
}

export default function MenuPlanPage() {
  // States untuk logged in users
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)
  
  // States untuk guest users
  const [guestData, setGuestData] = useState<GuestData>({
    motherName: '',
    childName: '',
    childAge: '',
    childWeight: '',
    childHeight: '',
    allergies: [],
    region: ''
  })
  const [guestStep, setGuestStep] = useState(1) // 1: nama ibu, 2: nama anak & umur, 3: berat & tinggi, 4: alergi, 5: daerah, 6: hasil
  
  // Loading states
  const [loading, setLoading] = useState(true)
  
  const { user } = useAuth()

  // Generate menu berdasarkan data anak
  const generateDailyMenu = (): DailyMenu => {
    const childAge = user && selectedChild 
      ? parseInt(calculateAge(selectedChild.birth_date).split(' ')[0]) 
      : parseInt(guestData.childAge)
    
    const childRegion = user && selectedChild ? 'jawa' : guestData.region
    const allergies = user && selectedChild ? selectedChild.allergies || [] : guestData.allergies

    // Menu base berdasarkan usia
    if (childAge <= 8) {
      // 6-8 bulan: Menu halus
      return {
        breakfast: {
          name: "Bubur Nasi Tim Hati Ayam",
          ingredients: ["30g beras putih", "20g hati ayam", "50ml ASI/susu formula", "1 sendok makan wortel parut"],
          nutrition: { calories: 95, protein: 8, carbs: 12, fat: 2, fiber: 1 },
          preparation: "Tim nasi dengan hati ayam dan wortel hingga lembut, haluskan dengan blender, tambahkan ASI/susu formula",
          tips: "Pastikan tekstur benar-benar halus untuk bayi 6-8 bulan"
        },
        snack1: {
          name: "Puree Pisang Alpukat",
          ingredients: ["1/4 buah pisang ambon", "1/4 buah alpukat", "1 sendok teh ASI/susu formula"],
          nutrition: { calories: 65, protein: 1, carbs: 8, fat: 3, fiber: 2 },
          preparation: "Haluskan pisang dan alpukat, tambahkan ASI/susu formula hingga tekstur halus",
          tips: "Pilih pisang yang matang sempurna untuk rasa manis alami"
        },
        lunch: {
          name: "Bubur Ikan Salmon Brokoli",
          ingredients: ["30g beras putih", "25g ikan salmon", "2 kuntum brokoli", "1 sendok teh minyak zaitun"],
          nutrition: { calories: 110, protein: 10, carbs: 12, fat: 4, fiber: 1 },
          preparation: "Tim beras dengan ikan salmon dan brokoli, haluskan dengan blender, tambahkan minyak zaitun",
          tips: "Pastikan ikan tidak ada duri dan tekstur benar-benar halus"
        },
        snack2: {
          name: "Puree Ubi Jalar Orange",
          ingredients: ["50g ubi jalar orange", "1 sendok teh ASI/susu formula"],
          nutrition: { calories: 55, protein: 1, carbs: 13, fat: 0, fiber: 2 },
          preparation: "Kukus ubi jalar hingga empuk, haluskan dengan garpu, tambahkan ASI/susu formula",
          tips: "Ubi jalar orange tinggi vitamin A yang baik untuk mata"
        },
        dinner: {
          name: "Bubur Ayam Labu Kuning",
          ingredients: ["30g beras putih", "20g daging ayam tanpa kulit", "30g labu kuning", "1 daun salam"],
          nutrition: { calories: 90, protein: 7, carbs: 11, fat: 2, fiber: 1 },
          preparation: "Tim semua bahan hingga empuk, buang daun salam, haluskan dengan blender",
          tips: "Labu kuning memberikan rasa manis alami dan vitamin A"
        }
      }
    } else if (childAge <= 12) {
      // 9-12 bulan: Menu lembek
      return {
        breakfast: {
          name: "Nasi Tim Telur Sayuran",
          ingredients: ["40g beras putih", "1/2 butir telur ayam", "2 sendok makan wortel cincang", "1 sendok makan bayam cincang", "1 sendok teh minyak zaitun"],
          nutrition: { calories: 125, protein: 9, carbs: 15, fat: 4, fiber: 2 },
          preparation: "Tim nasi dengan telur dan sayuran hingga lembek, tambahkan minyak zaitun",
          tips: "Pastikan telur matang sempurna untuk menghindari bakteri"
        },
        snack1: {
          name: "Finger Food Pisang Kukus",
          ingredients: ["1/2 buah pisang raja", "1 sendok makan tepung beras", "Air secukupnya"],
          nutrition: { calories: 80, protein: 2, carbs: 18, fat: 1, fiber: 2 },
          preparation: "Potong pisang memanjang, lumuri tepung beras, kukus 10 menit",
          tips: "Ukuran finger food harus pas untuk genggaman bayi"
        },
        lunch: {
          name: "Nasi Tim Ikan Kakap Tahu",
          ingredients: ["40g beras putih", "30g ikan kakap", "25g tahu", "1 sendok makan kangkung cincang", "1 siung bawang putih"],
          nutrition: { calories: 140, protein: 12, carbs: 16, fat: 5, fiber: 1 },
          preparation: "Tim semua bahan hingga nasi lembek dan ikan mudah dikunyah",
          tips: "Pilih ikan segar dan pastikan tidak ada duri"
        },
        snack2: {
          name: "Biskuit Bayi Homemade",
          ingredients: ["30g tepung beras", "10g tepung maizena", "1 sendok teh minyak zaitun", "Air hangat secukupnya"],
          nutrition: { calories: 70, protein: 1, carbs: 12, fat: 2, fiber: 0 },
          preparation: "Campur tepung dengan minyak dan air, bentuk biskuit, panggang 15 menit",
          tips: "Tekstur harus mudah larut di mulut bayi"
        },
        dinner: {
          name: "Bubur Ayam Kentang Wortel",
          ingredients: ["35g beras putih", "25g daging ayam giling", "30g kentang", "20g wortel", "1 sendok teh margarin"],
          nutrition: { calories: 135, protein: 8, carbs: 18, fat: 4, fiber: 2 },
          preparation: "Masak bubur hingga lembek, tambahkan ayam giling dan sayuran cincang halus",
          tips: "Konsistensi bubur harus pas - tidak terlalu encer atau kental"
        }
      }
    } else {
      // 12+ bulan: Menu keluarga yang dimodifikasi
      return {
        breakfast: {
          name: "Nasi Uduk Mini dengan Ayam Suwir",
          ingredients: ["50g beras putih", "30ml santan encer", "30g ayam suwir", "2 sendok makan timun parut", "1 sendok teh kerupuk remah"],
          nutrition: { calories: 165, protein: 12, carbs: 20, fat: 6, fiber: 1 },
          preparation: "Masak nasi dengan santan, sajikan dengan ayam suwir dan timun parut",
          tips: "Potong makanan sesuai kemampuan mengunyah anak"
        },
        snack1: {
          name: "Pancake Mini Pisang Oat",
          ingredients: ["2 sendok makan oat halus", "1/2 buah pisang", "1/4 butir telur", "1 sendok teh minyak zaitun"],
          nutrition: { calories: 95, protein: 4, carbs: 14, fat: 3, fiber: 2 },
          preparation: "Haluskan pisang, campur dengan oat dan telur, masak seperti pancake kecil",
          tips: "Ukuran mini memudahkan anak untuk memegang sendiri"
        },
        lunch: {
          name: "Nasi dengan Rendang Daging Cincang",
          ingredients: ["60g nasi putih", "40g daging sapi cincang", "1 sendok makan santan", "Bumbu rendang halus secukupnya", "1 sendok makan wortel rebus"],
          nutrition: { calories: 190, protein: 15, carbs: 22, fat: 7, fiber: 1 },
          preparation: "Masak daging cincang dengan bumbu rendang dan santan hingga empuk",
          tips: "Sesuaikan tingkat kepedasan untuk anak"
        },
        snack2: {
          name: "Sup Jagung Telur Puyuh",
          ingredients: ["3 sendok makan jagung manis pipil", "2 butir telur puyuh", "100ml kaldu ayam", "1 sendok teh tepung maizena"],
          nutrition: { calories: 85, protein: 6, carbs: 10, fat: 3, fiber: 1 },
          preparation: "Rebus jagung dalam kaldu, tambahkan telur puyuh dan tepung maizena sebagai pengental",
          tips: "Tekstur sup harus mudah ditelan anak"
        },
        dinner: {
          name: "Nasi Tim Soto Ayam",
          ingredients: ["50g beras putih", "40g ayam kampung cincang", "20g toge rebus", "1 sendok makan seledri cincang", "Kuah soto secukupnya"],
          nutrition: { calories: 155, protein: 13, carbs: 18, fat: 5, fiber: 2 },
          preparation: "Tim nasi hingga pulen, sajikan dengan ayam cincang dan sayuran dalam kuah soto",
          tips: "Pastikan kuah tidak terlalu berbumbu kuat"
        }
      }
    }
  }

  // Options for form
  const allergyOptions = ["Telur", "Kacang", "Susu", "Kedelai", "Gandum", "Ikan", "Udang", "Kacang Pohon"]
  const regionOptions = [
    { value: "jawa", label: "Jawa" },
    { value: "sumatra", label: "Sumatra" },
    { value: "kalimantan", label: "Kalimantan" },
    { value: "sulawesi", label: "Sulawesi" },
    { value: "papua", label: "Papua" },
    { value: "bali-nusa-tenggara", label: "Bali & Nusa Tenggara" },
    { value: "maluku", label: "Maluku" }
  ]

  useEffect(() => {
    if (user) {
      loadChildren()
    } else {
      setLoading(false)
    }
  }, [user])

  const loadChildren = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      const { data, error } = await getChildren(user.id)
      if (error) {
        console.error('Error loading children:', error)
      } else {
        setChildren(data || [])
      }
    } catch (error) {
      console.error('Error loading children:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth())
    
    if (months < 12) {
      return `${months} bulan`
    } else {
      const years = Math.floor(months / 12)
      const remainingMonths = months % 12
      return remainingMonths > 0 ? `${years} tahun ${remainingMonths} bulan` : `${years} tahun`
    }
  }

  const handleGuestInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setGuestData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAllergyToggle = (allergy: string) => {
    setGuestData(prev => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter(a => a !== allergy)
        : [...prev.allergies, allergy]
    }))
  }

  const handleChildSelect = (child: Child) => {
    setSelectedChild(child)
    setGuestStep(6) // Skip to results
  }

  const handleGuestNext = () => {
    if (guestStep < 6) {
      setGuestStep(guestStep + 1)
    }
  }

  const handleGuestBack = () => {
    if (guestStep > 1) {
      setGuestStep(guestStep - 1)
    }
  }

  const isGuestStepValid = () => {
    switch (guestStep) {
      case 1:
        return guestData.motherName.trim() !== ""
      case 2:
        return guestData.childName.trim() !== "" && guestData.childAge !== ""
      case 3:
        return guestData.childWeight !== "" && guestData.childHeight !== ""
      case 4:
        return true // Alergi optional
      case 5:
        return guestData.region !== ""
      default:
        return false
    }
  }

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
              <p className="text-eastern-blue-600">Memuat data...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // LOGGED IN USER - Show children list
  if (user && guestStep !== 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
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
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-bold text-eastern-blue-900 mb-2">
                  Rekomendasi Menu MPASI
                </h1>
                <p className="text-eastern-blue-700 text-lg">
                  Pilih anak untuk mendapatkan rekomendasi menu yang tepat
                </p>
              </div>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Kelola Data Anak
                </Button>
              </Link>
            </div>

            {/* Children List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {children.length === 0 ? (
                <div className="col-span-full text-center py-16">
                  <Baby className="w-20 h-20 text-eastern-blue-300 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-eastern-blue-600 mb-4">
                    Belum ada data anak
                  </h3>
                  <p className="text-eastern-blue-500 mb-6 max-w-md mx-auto">
                    Tambahkan data anak terlebih dahulu untuk mendapatkan rekomendasi menu MPASI yang tepat
                  </p>
                  <Link href="/dashboard">
                    <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Data Anak
                    </Button>
                  </Link>
                </div>
              ) : (
                children.map((child, index) => (
                  <motion.div
                    key={child.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="p-6 border-2 border-eastern-blue-200 hover:border-eastern-blue-400 cursor-pointer transition-all hover:shadow-lg group"
                      onClick={() => handleChildSelect(child)}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-eastern-blue-100 rounded-full flex items-center justify-center group-hover:bg-eastern-blue-200 transition-colors">
                            <Baby className="w-6 h-6 text-eastern-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-eastern-blue-900">{child.name}</h3>
                            <p className="text-eastern-blue-600 text-sm">
                              {calculateAge(child.birth_date)}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-eastern-blue-400 group-hover:text-eastern-blue-600 transition-colors" />
                      </div>
                      
                      <div className="space-y-2 text-sm text-eastern-blue-700 mb-4">
                        <div className="flex justify-between">
                          <span>Lahir:</span>
                          <span className="font-medium">
                            {new Date(child.birth_date).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        {child.weight && (
                          <div className="flex justify-between">
                            <span>Berat:</span>
                            <span className="font-medium">{child.weight} kg</span>
                          </div>
                        )}
                        {child.height && (
                          <div className="flex justify-between">
                            <span>Tinggi:</span>
                            <span className="font-medium">{child.height} cm</span>
                          </div>
                        )}
                      </div>

                      {child.allergies && child.allergies.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-orange-700 mb-1">Alergi:</p>
                          <div className="flex flex-wrap gap-1">
                            {child.allergies.slice(0, 3).map((allergy, idx) => (
                              <span
                                key={idx}
                                className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full"
                              >
                                {allergy}
                              </span>
                            ))}
                            {child.allergies.length > 3 && (
                              <span className="text-xs text-orange-600">
                                +{child.allergies.length - 3} lagi
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <Button 
                        size="sm"
                        className="w-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white"
                      >
                        Dapatkan Rekomendasi Menu
                      </Button>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // GUEST USER - Step-by-step form
  if (!user && guestStep < 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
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
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-eastern-blue-100"
          >
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      guestStep >= i
                        ? "bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white shadow-lg"
                        : "bg-eastern-blue-100 text-eastern-blue-600"
                    }`}
                    animate={{ scale: guestStep === i ? 1.1 : 1 }}
                  >
                    {i}
                  </motion.div>
                ))}
              </div>
              <div className="w-full bg-eastern-blue-100 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 h-2 rounded-full"
                  animate={{ width: `${(guestStep / 5) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Step Content */}
            <motion.div
              key={guestStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Step 1: Nama Ibu */}
              {guestStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Selamat Datang di GATA</h2>
                    <p className="text-eastern-blue-700">Mari kita mulai dengan mengenal Anda</p>
                  </div>
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-3">
                      Nama Ibu
                    </label>
                    <input
                      type="text"
                      name="motherName"
                      value={guestData.motherName}
                      onChange={handleGuestInputChange}
                      className="w-full px-6 py-4 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50 transition-all"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-eastern-blue-200 text-center">
                    <p className="text-eastern-blue-600 text-sm mb-3">
                      Sudah punya akun GATA?
                    </p>
                    <Link href="/login">
                      <Button variant="outline" className="w-full border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50">
                        Masuk ke Akun Saya
                      </Button>
                    </Link>
                  </div>
                </div>
              )}

              {/* Step 2: Nama Anak & Umur */}
              {guestStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Data Anak untuk {guestData.motherName}</h2>
                    <p className="text-eastern-blue-700">Masukkan nama dan usia anak</p>
                  </div>
                  
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Nama Anak
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={guestData.childName}
                      onChange={handleGuestInputChange}
                      className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      placeholder="Masukkan nama anak"
                    />
                  </div>

                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Usia Anak (bulan)
                    </label>
                    <input
                      type="number"
                      name="childAge"
                      value={guestData.childAge}
                      onChange={handleGuestInputChange}
                      className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                      placeholder="6"
                      min="6"
                      max="36"
                    />
                    <p className="text-xs text-eastern-blue-600 mt-1">MPASI dimulai dari 6 bulan</p>
                  </div>
                </div>
              )}

              {/* Step 3: Berat & Tinggi */}
              {guestStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Data Kesehatan {guestData.childName}</h2>
                    <p className="text-eastern-blue-700">Masukkan berat dan tinggi badan anak</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-eastern-blue-900 font-semibold mb-2">
                        Berat Badan (kg)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        name="childWeight"
                        value={guestData.childWeight}
                        onChange={handleGuestInputChange}
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                        placeholder="8.5"
                      />
                    </div>

                    <div>
                      <label className="block text-eastern-blue-900 font-semibold mb-2">
                        Tinggi Badan (cm)
                      </label>
                      <input
                        type="number"
                        name="childHeight"
                        value={guestData.childHeight}
                        onChange={handleGuestInputChange}
                        className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                        placeholder="70"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Alergi */}
              {guestStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Alergi {guestData.childName}</h2>
                    <p className="text-eastern-blue-700">Tandai alergi atau makanan yang tidak cocok untuk anak</p>
                  </div>

                  <div className="space-y-3">
                    {allergyOptions.map((allergy) => (
                      <motion.label
                        key={allergy}
                        className="flex items-center p-4 border-2 border-eastern-blue-200 rounded-xl cursor-pointer hover:bg-eastern-blue-50 transition-all"
                        whileHover={{ scale: 1.02 }}
                      >
                        <input
                          type="checkbox"
                          checked={guestData.allergies.includes(allergy)}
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

              {/* Step 5: Daerah */}
              {guestStep === 5 && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Daerah Asal</h2>
                    <p className="text-eastern-blue-700">Pilih daerah untuk rekomendasi makanan lokal</p>
                  </div>

                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Daerah/Wilayah
                    </label>
                    <select
                      name="region"
                      value={guestData.region}
                      onChange={handleGuestInputChange}
                      className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                    >
                      <option value="">Pilih daerah/wilayah</option>
                      {regionOptions.map((region) => (
                        <option key={region.value} value={region.value}>
                          {region.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-eastern-blue-600 mt-1">Untuk rekomendasi makanan lokal yang sesuai</p>
                  </div>

                  <div className="bg-eastern-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-eastern-blue-900 mb-2">📋 Ringkasan Data:</h4>
                    <div className="text-sm text-eastern-blue-700 space-y-1">
                      <p><span className="font-medium">Ibu:</span> {guestData.motherName}</p>
                      <p><span className="font-medium">Anak:</span> {guestData.childName}</p>
                      <p><span className="font-medium">Usia:</span> {guestData.childAge} bulan</p>
                      <p><span className="font-medium">Berat:</span> {guestData.childWeight} kg</p>
                      <p><span className="font-medium">Tinggi:</span> {guestData.childHeight} cm</p>
                      <p><span className="font-medium">Alergi:</span> {guestData.allergies.length > 0 ? guestData.allergies.join(', ') : 'Tidak ada'}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-12">
              <Button
                onClick={handleGuestBack}
                disabled={guestStep === 1}
                variant="outline"
                className="flex-1 py-3 border-eastern-blue-300 text-eastern-blue-600 hover:bg-eastern-blue-50 disabled:opacity-50 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>
              <Button
                onClick={handleGuestNext}
                disabled={!isGuestStepValid()}
                className="flex-1 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white py-3 disabled:opacity-50"
              >
                {guestStep === 5 ? "Dapatkan Rekomendasi" : "Lanjutkan"}
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // RESULTS PAGE - Show recommendations (step 6)
  if (guestStep === 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <Button
            onClick={() => {
              if (user) {
                setSelectedChild(null)
                setGuestStep(1)
              } else {
                setGuestStep(5)
              }
            }}
            variant="outline"
            className="mb-6 border-eastern-blue-300 text-eastern-blue-700"
          >
            <ChevronLeft size={20} />
            {user ? 'Pilih Anak Lain' : 'Ubah Data'}
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-eastern-blue-900 mb-2">
                Rekomendasi Menu MPASI
              </h1>
              <p className="text-eastern-blue-700">
                {user && selectedChild ? (
                  <>Menu untuk <span className="font-bold">{selectedChild.name}</span></>
                ) : (
                  <>Menu untuk <span className="font-bold">{guestData.childName}</span> - Ibu {guestData.motherName}</>
                )}
              </p>
            </div>

            {/* CTA untuk guest user */}
            {!user && (
              <Card className="p-6 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white mb-8">
                <h3 className="text-xl font-bold mb-2">Halo {guestData.motherName}! 👋</h3>
                <p className="mb-4">Ingin menyimpan data {guestData.childName} dan mendapat rekomendasi yang lebih personal?</p>
                <div className="flex gap-4">
                  <Link href="/register">
                    <Button variant="outline" className="bg-white text-eastern-blue-600 border-white hover:bg-eastern-blue-50">
                      Daftar Sekarang
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-eastern-blue-600">
                      Login
                    </Button>
                  </Link>
                </div>
              </Card>
            )}

            {/* Menu Recommendations */}
            <div className="space-y-6">
              {/* Daily Menu Cards */}
              {(() => {
                const dailyMenu = generateDailyMenu()
                const menuTimes = [
                  { key: 'breakfast', label: 'Sarapan', time: '07:00', icon: '🌅', color: 'from-orange-100 to-orange-200' },
                  { key: 'snack1', label: 'Snack Pagi', time: '09:30', icon: '🍎', color: 'from-green-100 to-green-200' },
                  { key: 'lunch', label: 'Makan Siang', time: '12:00', icon: '☀️', color: 'from-yellow-100 to-yellow-200' },
                  { key: 'snack2', label: 'Snack Sore', time: '15:00', icon: '🥨', color: 'from-purple-100 to-purple-200' },
                  { key: 'dinner', label: 'Makan Malam', time: '18:00', icon: '🌙', color: 'from-blue-100 to-blue-200' }
                ]

                return (
                  <div className="grid gap-6">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold text-eastern-blue-900 mb-2">
                        Menu Harian Lengkap
                      </h2>
                      <p className="text-eastern-blue-700">
                        Jadwal makan sehari dengan bahan dan kandungan gizi
                      </p>
                    </div>

                    {menuTimes.map((timeSlot, index) => {
                      const menuItem = dailyMenu[timeSlot.key as keyof DailyMenu]
                      return (
                        <motion.div
                          key={timeSlot.key}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="overflow-hidden border-2 border-eastern-blue-200 hover:border-eastern-blue-400 transition-all">
                            <div className={`bg-gradient-to-r ${timeSlot.color} p-4`}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <span className="text-2xl">{timeSlot.icon}</span>
                                  <div>
                                    <h3 className="text-lg font-bold text-gray-800">{timeSlot.label}</h3>
                                    <div className="flex items-center text-sm text-gray-600">
                                      <Clock className="w-4 h-4 mr-1" />
                                      {timeSlot.time}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-medium text-gray-600">Kalori</div>
                                  <div className="text-xl font-bold text-gray-800">{menuItem.nutrition.calories}</div>
                                </div>
                              </div>
                            </div>

                            <div className="p-6">
                              <div className="mb-4">
                                <h4 className="text-xl font-bold text-eastern-blue-900 mb-2 flex items-center">
                                  <Utensils className="w-5 h-5 mr-2" />
                                  {menuItem.name}
                                </h4>
                              </div>

                              <div className="grid md:grid-cols-2 gap-6">
                                {/* Bahan-bahan */}
                                <div>
                                  <h5 className="font-semibold text-eastern-blue-800 mb-3 flex items-center">
                                    <Scale className="w-4 h-4 mr-2" />
                                    Bahan-bahan:
                                  </h5>
                                  <ul className="space-y-1">
                                    {menuItem.ingredients.map((ingredient, idx) => (
                                      <li key={idx} className="text-sm text-eastern-blue-700 flex items-start">
                                        <span className="w-2 h-2 bg-eastern-blue-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                        {ingredient}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Kandungan Gizi */}
                                <div>
                                  <h5 className="font-semibold text-eastern-blue-800 mb-3 flex items-center">
                                    <Zap className="w-4 h-4 mr-2" />
                                    Kandungan Gizi:
                                  </h5>
                                  <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div className="bg-eastern-blue-50 p-2 rounded">
                                      <div className="font-medium text-eastern-blue-900">Protein</div>
                                      <div className="text-eastern-blue-700">{menuItem.nutrition.protein}g</div>
                                    </div>
                                    <div className="bg-eastern-blue-50 p-2 rounded">
                                      <div className="font-medium text-eastern-blue-900">Karbohidrat</div>
                                      <div className="text-eastern-blue-700">{menuItem.nutrition.carbs}g</div>
                                    </div>
                                    <div className="bg-eastern-blue-50 p-2 rounded">
                                      <div className="font-medium text-eastern-blue-900">Lemak</div>
                                      <div className="text-eastern-blue-700">{menuItem.nutrition.fat}g</div>
                                    </div>
                                    <div className="bg-eastern-blue-50 p-2 rounded">
                                      <div className="font-medium text-eastern-blue-900">Serat</div>
                                      <div className="text-eastern-blue-700">{menuItem.nutrition.fiber}g</div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Cara Pembuatan */}
                              <div className="mt-4">
                                <h5 className="font-semibold text-eastern-blue-800 mb-2">Cara Pembuatan:</h5>
                                <p className="text-sm text-eastern-blue-700 bg-eastern-blue-50 p-3 rounded-lg">
                                  {menuItem.preparation}
                                </p>
                              </div>

                              {/* Tips */}
                              <div className="mt-3">
                                <h5 className="font-semibold text-orange-600 mb-2">💡 Tips:</h5>
                                <p className="text-sm text-orange-700 bg-orange-50 p-3 rounded-lg border border-orange-200">
                                  {menuItem.tips}
                                </p>
                              </div>
                            </div>
                          </Card>
                        </motion.div>
                      )
                    })}

                    {/* Ringkasan Gizi Harian */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <Card className="p-6 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                        <h3 className="text-xl font-bold mb-4 text-center">📊 Total Gizi Harian</h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                          {(() => {
                            const totalNutrition = Object.values(dailyMenu).reduce((total, meal) => ({
                              calories: total.calories + meal.nutrition.calories,
                              protein: total.protein + meal.nutrition.protein,
                              carbs: total.carbs + meal.nutrition.carbs,
                              fat: total.fat + meal.nutrition.fat,
                              fiber: total.fiber + meal.nutrition.fiber
                            }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 })

                            return [
                              { label: 'Total Kalori', value: `${totalNutrition.calories} kcal`, icon: '🔥' },
                              { label: 'Protein', value: `${totalNutrition.protein}g`, icon: '💪' },
                              { label: 'Karbohidrat', value: `${totalNutrition.carbs}g`, icon: '🌾' },
                              { label: 'Lemak', value: `${totalNutrition.fat}g`, icon: '🥑' },
                              { label: 'Serat', value: `${totalNutrition.fiber}g`, icon: '🥬' }
                            ].map((nutrient, idx) => (
                              <div key={idx} className="text-center bg-white bg-opacity-20 p-3 rounded-lg">
                                <div className="text-2xl mb-1">{nutrient.icon}</div>
                                <div className="font-bold text-lg">{nutrient.value}</div>
                                <div className="text-sm opacity-90">{nutrient.label}</div>
                              </div>
                            ))
                          })()}
                        </div>

                        <div className="mt-4 p-3 bg-white bg-opacity-20 rounded-lg">
                          <p className="text-sm text-center">
                            <strong>Catatan:</strong> Menu ini disesuaikan dengan usia {user && selectedChild ? calculateAge(selectedChild.birth_date) : `${guestData.childAge} bulan`} 
                            {guestData.allergies.length > 0 && ` dan menghindari alergi: ${guestData.allergies.join(', ')}`}
                          </p>
                        </div>
                      </Card>
                    </motion.div>
                  </div>
                )
              })()}
            </div>

            {/* Data summary */}
            <div className="text-left bg-eastern-blue-50 p-4 rounded-lg mt-6">
              <h4 className="font-semibold text-eastern-blue-900 mb-2">📊 Data yang digunakan:</h4>
              {user && selectedChild ? (
                <div className="text-sm text-eastern-blue-700 space-y-1">
                  <p><span className="font-medium">Nama:</span> {selectedChild.name}</p>
                  <p><span className="font-medium">Usia:</span> {calculateAge(selectedChild.birth_date)}</p>
                  {selectedChild.weight && <p><span className="font-medium">Berat:</span> {selectedChild.weight} kg</p>}
                  {selectedChild.height && <p><span className="font-medium">Tinggi:</span> {selectedChild.height} cm</p>}
                  {selectedChild.allergies && selectedChild.allergies.length > 0 && (
                    <p><span className="font-medium">Alergi:</span> {selectedChild.allergies.join(', ')}</p>
                  )}
                </div>
              ) : (
                <div className="text-sm text-eastern-blue-700 space-y-1">
                  <p><span className="font-medium">Ibu:</span> {guestData.motherName}</p>
                  <p><span className="font-medium">Anak:</span> {guestData.childName}</p>
                  <p><span className="font-medium">Usia:</span> {guestData.childAge} bulan</p>
                  <p><span className="font-medium">Berat:</span> {guestData.childWeight} kg</p>
                  <p><span className="font-medium">Tinggi:</span> {guestData.childHeight} cm</p>
                  <p><span className="font-medium">Daerah:</span> {regionOptions.find(r => r.value === guestData.region)?.label}</p>
                  <p><span className="font-medium">Alergi:</span> {guestData.allergies.length > 0 ? guestData.allergies.join(', ') : 'Tidak ada'}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return null
}
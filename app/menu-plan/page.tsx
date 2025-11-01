"use client"

import { useEffect, useState, useRef, useCallback, memo, Suspense } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, Baby, Plus, ArrowRight, ChevronRight, AlertCircle, Clock, Utensils, Scale, Zap, Loader2, ChevronDown, ChevronUp } from "lucide-react"
import { useAuth } from '@/hooks/use-auth'
import { useRouter, useSearchParams } from 'next/navigation'
import { getChildren, Child } from '@/lib/supabase'
import { MenuGenerationLoading } from "@/components/loading-spinner"
import { 
  generateMenuPlan, 
  childToUserProfile, 
  calculateAgeInMonths,
  type MenuPlanResponse,
  type MealPlan as APIMealPlan,
  type Meal as APIMeal
} from '@/lib/api'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

interface GuestData {
  motherName: string
  childName: string
  childAge: string
  childGender: 'laki-laki' | 'perempuan' | ''
  childWeight: string
  childHeight: string
  allergies: string[]
  region: string
}

// Using API response types from lib/api.ts

// Safe localStorage access for SSR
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

// Component that uses useSearchParams - wrapped in Suspense
function MenuPlanContent() {
  // States untuk logged in users
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)
  
  // States untuk guest users
  const [guestData, setGuestData] = useState<GuestData>({
    motherName: '',
    childName: '',
    childAge: '',
    childGender: '',
    childWeight: '',
    childHeight: '',
    allergies: [],
    region: ''
  })
  const [guestStep, setGuestStep] = useState(1) // 1: nama ibu, 2: nama anak & umur & gender, 3: berat & tinggi, 4: alergi, 5: daerah, 6: hasil
  
  // Loading states
  const [loading, setLoading] = useState(true)
  const [generatingMenu, setGeneratingMenu] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [generationMessage, setGenerationMessage] = useState("")
  const [generationSuccess, setGenerationSuccess] = useState(false)
  
  // API Response state
  const [menuResponse, setMenuResponse] = useState<MenuPlanResponse | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  
  // Accordion state for instructions
  const [expandedInstructions, setExpandedInstructions] = useState<{ [key: number]: boolean }>({})
  
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, loading: authLoading } = useAuth()
  
  // Ref to track if component is mounted to prevent state updates on unmounted components
  const isMountedRef = useRef(true)
  
  // Ref to track if data has been initialized from cache
  const cacheInitializedRef = useRef(false)

  // Save menu to localStorage
  const saveMenuToCache = (response: MenuPlanResponse, childData: any) => {
    try {
      const cacheData = {
        menuResponse: response,
        childData,
        timestamp: Date.now()
      }
      safeLocalStorage.setItem('gata_menu_cache', JSON.stringify(cacheData))
      console.log('💾 [MENU-PLAN] Menu saved to cache')
    } catch (error) {
      console.error('Error saving to cache:', error)
    }
  }

  // Load menu from localStorage
  const loadMenuFromCache = () => {
    try {
      const cached = safeLocalStorage.getItem('gata_menu_cache')
      if (!cached) return null
      
      const cacheData = JSON.parse(cached)
      
      // Cache expires after 24 hours
      const cacheAge = Date.now() - cacheData.timestamp
      const cacheMaxAge = 24 * 60 * 60 * 1000 // 24 hours
      
      if (cacheAge > cacheMaxAge) {
        safeLocalStorage.removeItem('gata_menu_cache')
        return null
      }
      
      console.log('📦 [MENU-PLAN] Menu loaded from cache')
      return cacheData
    } catch (error) {
      console.error('Error loading from cache:', error)
      return null
    }
  }

  // Generate menu using API
  const generateMenuFromAPI = async (childData: {
    age: number
    weight: number
    height: number
    allergies: string[]
    gender: 'laki-laki' | 'perempuan'
    region: string
    childName?: string
    motherName?: string
  }) => {
    setGeneratingMenu(true)
    setGenerationProgress(0)
    setGenerationSuccess(false)
    setApiError(null)
    setGenerationMessage("Mempersiapkan data anak...")
    
    console.log('🚀 [MENU-PLAN] Memulai generate menu plan...')
    console.log('  [MENU-PLAN] Data anak:', {
      umur: `${childData.age} bulan`,
      beratBadan: `${childData.weight} kg`,
      tinggiBadan: `${childData.height} cm`,
      jenisKelamin: childData.gender,
      alergi: childData.allergies.length > 0 ? childData.allergies : 'Tidak ada',
      daerah: childData.region
    })
    
    try {
      const startTime = Date.now()
      
      // Initial preparation
      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(10)
      setGenerationMessage("Menganalisis profil kesehatan anak...")
      
      console.log('🔄 [MENU-PLAN] Membuat user profile...')
      const userProfile = childToUserProfile(
        childData.age,
        childData.weight,
        childData.height,
        childData.allergies,
        childData.gender,
        childData.region
      )
      console.log('✅ [MENU-PLAN] User profile dibuat:', userProfile)

      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(20)
      setGenerationMessage("Menghitung kebutuhan nutrisi harian...")

      const request = {
        user_profile: userProfile,
        jumlah_hari: 1,
        preferensi_tambahan: undefined
      }

      await new Promise(resolve => setTimeout(resolve, 800))
      setGenerationProgress(35)
      setGenerationMessage("Menghubungi AI untuk rekomendasi menu...")

      console.log('📡 [MENU-PLAN] Mengirim request ke backend API...')
      console.log('   Endpoint: POST /api/generate-menu')
      console.log('   Request:', JSON.stringify(request, null, 2))
      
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
      const response = await menuPlanPromise
      
      // Wait for progress animation to catch up if API is faster
      await progressPromise
      
      
      setGenerationProgress(100)
      setGenerationSuccess(true)
      setGenerationMessage("Menu MPASI berhasil dibuat! 🎉")
      
      const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2)
      console.log(`✅ [MENU-PLAN] Response diterima dalam ${elapsedTime} detik`)
      console.log('  [MENU-PLAN] Response structure:', response)
      
      if (response.status === 'success' && response.data) {
        console.log('🍽️  [MENU-PLAN] Menu data received:', Object.keys(response.data))
        console.log('   Daily summary:', response.data.daily_summary)
      }
      
      setMenuResponse(response)
      saveMenuToCache(response, childData)
      
      // Show success state for a moment
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setGuestStep(6) // Move to results page
      
      console.log('🎉 [MENU-PLAN] Menu plan berhasil ditampilkan!')
      
    } catch (error) {
      console.error('❌ [MENU-PLAN] Error generating menu:', error)
      console.error('   Error detail:', error instanceof Error ? error.message : 'Unknown error')
      setApiError(error instanceof Error ? error.message : 'Gagal menghasilkan menu. Silakan coba lagi.')
    } finally {
      setGeneratingMenu(false)
    }
  }

  // Options for form
  const allergyOptions = ["Telur", "Kacang", "Susu", "Kedelai", "Gandum", "Ikan", "Udang", "Kacang Pohon"]
  const regionOptions = [
    { value: "Pesisir", label: "Pesisir", icon: "🌊", description: "Daerah dekat laut/pantai" },
    { value: "Pegunungan", label: "Pegunungan", icon: "⛰️", description: "Daerah dataran tinggi" }
  ]

  // Initialize from cache on mount - runs ONCE
  useEffect(() => {
    if (cacheInitializedRef.current) return
    
    console.log('[MENU-PLAN] Initializing from cache...')
    
    // Check if user is coming from dashboard with childId
    const childId = searchParams.get('childId')
    
    // Only load cache if user is not logged in or no childId in URL
    // This prevents cache from blocking auto-generation for logged-in users
    if (!childId || !user) {
      const cached = loadMenuFromCache()
      if (cached) {
        console.log('[MENU-PLAN] Cache found, restoring...')
        setMenuResponse(cached.menuResponse)
        // Restore guest step if showing results
        if (cached.menuResponse && cached.childData) {
          setGuestStep(6)
          // Restore guest data if it exists
          if (cached.childData.motherName) {
            setGuestData(prev => ({
              ...prev,
              motherName: cached.childData.motherName || '',
              childName: cached.childData.childName || '',
              childAge: cached.childData.age?.toString() || '',
              childGender: cached.childData.gender || '',
              childWeight: cached.childData.weight?.toString() || '',
              childHeight: cached.childData.height?.toString() || '',
              allergies: cached.childData.allergies || [],
              region: cached.childData.region || ''
            }))
          }
        }
      } else {
        console.log('[MENU-PLAN] No cache found')
      }
    } else {
      console.log('[MENU-PLAN] Skipping cache load - user has childId in URL')
    }
    
    cacheInitializedRef.current = true
  }, [searchParams, user])

  // Load children when auth completes - runs ONCE per auth state
  useEffect(() => {
    isMountedRef.current = true;
    
    // Early returns to prevent unnecessary runs
    if (authLoading) {
      console.log('[MENU-PLAN] Auth loading, skipping...')
      return
    }
    
    console.log('[MENU-PLAN] Auth ready, user:', !!user)
    
    const loadData = async () => {
      if (user && isMountedRef.current) {
        console.log('[MENU-PLAN] Loading children for user...')
        setLoading(true)
        try {
          const { data, error } = await getChildren(user.id)
          if (error) {
            console.error('[MENU-PLAN] Error loading children:', error)
          } else if (isMountedRef.current) {
            console.log('[MENU-PLAN] Children loaded:', data?.length || 0)
            setChildren(data || [])
            
            // Check if there's a childId in URL parameters and auto-select that child
            const childId = searchParams.get('childId')
            if (childId && data) {
              const child = data.find(c => c.id === childId)
              if (child) {
                console.log('[MENU-PLAN] Auto-selecting child from URL:', child.name)
                // Clear cache to ensure fresh generation
                safeLocalStorage.removeItem('gata_menu_cache')
                console.log('[MENU-PLAN] Cache cleared for fresh generation')
                // Call handleChildSelect asynchronously to trigger menu generation
                setTimeout(() => {
                  if (isMountedRef.current) {
                    handleChildSelect(child)
                  }
                }, 100)
              }
            }
          }
        } catch (error) {
          console.error('[MENU-PLAN] Error loading children:', error)
        } finally {
          if (isMountedRef.current) {
            setLoading(false)
          }
        }
      } else if (isMountedRef.current) {
        console.log('[MENU-PLAN] No user, guest mode')
        setLoading(false)
      }
    }
    
    loadData()
    
    return () => {
      isMountedRef.current = false;
    };
  }, [user, authLoading, searchParams]) // Add searchParams to dependencies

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

  // Format age from months (number) to readable string
  const formatAgeFromMonths = (ageInMonths: number | null | undefined) => {
    if (!ageInMonths) return 'Usia tidak diketahui'
    
    if (ageInMonths < 12) {
      return `${ageInMonths} bulan`
    } else {
      const years = Math.floor(ageInMonths / 12)
      const remainingMonths = ageInMonths % 12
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

  const handleChildSelect = async (child: Child) => {
    console.log('[MENU-PLAN] handleChildSelect called for:', child.name)
    setSelectedChild(child)
    
    // Generate menu from API
    if (!child.age) {
      console.error('[MENU-PLAN] Data usia tidak lengkap')
      setApiError('Data usia anak tidak lengkap. Mohon lengkapi data di Dashboard.')
      return
    }
    
    // Set loading state immediately
    console.log('[MENU-PLAN] Setting loading state...')
    setGeneratingMenu(true)
    setGenerationProgress(0)
    setGenerationMessage("Mempersiapkan...")
    setApiError(null)
    
    // Small delay to ensure UI updates
    await new Promise(resolve => setTimeout(resolve, 100))
    
    const ageInMonths = child.age // Use age directly from database
    console.log('[MENU-PLAN] Child age from DB:', ageInMonths, 'months')
    
    const childData = {
      age: ageInMonths,
      weight: child.weight || 8,
      height: child.height || 70,
      allergies: child.allergies || [],
      gender: child.gender || 'laki-laki',
      region: child.region || 'Pesisir', // Use region from database
      childName: child.name,
      motherName: user?.email || ''
    }
    
    console.log('[MENU-PLAN] Calling generateMenuFromAPI with data:', childData)
    await generateMenuFromAPI(childData)
  }

  const handleGuestNext = async () => {
    if (guestStep === 5) {
      // Last step - generate menu
      // Ensure loading state is set immediately
      setGeneratingMenu(true)
      setGenerationProgress(0)
      setGenerationMessage("Mempersiapkan...")
      
      // Small delay to ensure UI updates
      await new Promise(resolve => setTimeout(resolve, 100))
      
      await generateMenuFromAPI({
        age: parseInt(guestData.childAge),
        weight: parseFloat(guestData.childWeight),
        height: parseFloat(guestData.childHeight),
        allergies: guestData.allergies,
        gender: guestData.childGender as 'laki-laki' | 'perempuan',
        region: guestData.region,
        childName: guestData.childName,
        motherName: guestData.motherName
      })
    } else if (guestStep < 6) {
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
        return guestData.childName.trim() !== "" && guestData.childAge !== "" && guestData.childGender !== ""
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

  // Simplified loading logic - only show loading on initial mount
  const isInitialLoading = authLoading && !cacheInitializedRef.current
  // Don't show loading spinner if we're about to generate menu (generatingMenu will show its own animation)
  const isLoadingChildren = loading && user && !menuResponse && !generatingMenu && cacheInitializedRef.current
  
  if (isInitialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
              <p className="text-eastern-blue-600">Memuat...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (isLoadingChildren) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
              <p className="text-eastern-blue-600">Memuat data anak...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS PAGE - Show recommendations (step 6) - CHECK THIS FIRST!
  if (guestStep === 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        {/* Show loading animation when generating */}
        <MenuGenerationLoading 
          isVisible={generatingMenu} 
          progress={generationProgress}
          message={generationMessage}
          isSuccess={generationSuccess}
        />
        
        <div className={`container mx-auto max-w-6xl ${generatingMenu ? 'hidden' : 'block'}`}>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-4 mb-8 px-4">
            <Button
              onClick={() => {
                if (user) {
                  setSelectedChild(null)
                  setMenuResponse(null)
                  setGuestStep(1)
                  safeLocalStorage.removeItem('gata_menu_cache')
                } else {
                  setGuestStep(5)
                }
              }}
              variant="outline"
              className="w-full sm:w-auto border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50"
            >
              <ChevronLeft size={20} className="mr-2" />
              {user ? 'Pilih Anak Lain' : 'Ubah Data'}
            </Button>
            
            {user && selectedChild && (
              <Link href="/dashboard" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50">
                  Kelola Data Anak
                </Button>
              </Link>
            )}
            
            <Button
              onClick={async () => {
                safeLocalStorage.removeItem('gata_menu_cache')
                setMenuResponse(null)
                setApiError(null)
                
                // Set loading immediately
                setGeneratingMenu(true)
                setGenerationProgress(0)
                setGenerationMessage("Mempersiapkan...")
                
                // Small delay to ensure UI updates
                await new Promise(resolve => setTimeout(resolve, 100))
                
                if (selectedChild && selectedChild.age) {
                  await generateMenuFromAPI({
                    age: selectedChild.age,
                    weight: selectedChild.weight || 8,
                    height: selectedChild.height || 70,
                    allergies: selectedChild.allergies || [],
                    gender: selectedChild.gender || 'laki-laki',
                    region: selectedChild.region || 'Pesisir',
                    childName: selectedChild.name,
                    motherName: user?.email || ''
                  })
                } else {
                  await generateMenuFromAPI({
                    age: parseInt(guestData.childAge),
                    weight: parseFloat(guestData.childWeight),
                    height: parseFloat(guestData.childHeight),
                    allergies: guestData.allergies,
                    gender: guestData.childGender as 'laki-laki' | 'perempuan',
                    region: guestData.region,
                    childName: guestData.childName,
                    motherName: guestData.motherName
                  })
                }
              }}
              disabled={generatingMenu}
              className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 disabled:opacity-50"
            >
              {generatingMenu ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>Generate Menu Baru</>
              )}
            </Button>
          </div>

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
            
            {/* Show spinner when waiting for menu but not actively generating */}
            {!menuResponse && !generatingMenu && !apiError && (
              <div className="flex flex-col items-center justify-center py-16">
                <Loader2 className="w-16 h-16 animate-spin text-eastern-blue-600 mb-4" />
                <p className="text-eastern-blue-700 font-medium">Memuat menu...</p>
              </div>
            )}

            {/* Error state */}
            {apiError && !generatingMenu && (
              <Card className="p-6 bg-orange-50 border-orange-300">
                <div className="flex items-start gap-3 text-orange-900">
                  <AlertCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-bold mb-2 text-lg">⏳ Backend Sedang Warming Up</h3>
                    <p className="text-sm mb-3">{apiError}</p>
                    
                    {/* Helpful tips */}
                    {(apiError.includes('504') || apiError.includes('timeout') || apiError.includes('cold start')) && (
                      <div className="bg-white bg-opacity-50 p-3 rounded-lg mb-3 text-sm">
                        <p className="font-semibold mb-2">  Tips:</p>
                        <ul className="list-disc list-inside space-y-1 text-orange-800">
                          <li>Backend Azure membutuhkan waktu untuk "bangun" (cold start)</li>
                          <li>Percobaan kedua biasanya lebih cepat dan berhasil</li>
                          <li>Tunggu 10-30 detik sebelum mencoba lagi</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
                <Button 
                  onClick={async () => {
                    setApiError(null)
                    setGeneratingMenu(true)
                    setGenerationProgress(0)
                    setGenerationMessage("Mempersiapkan...")
                    
                    await new Promise(resolve => setTimeout(resolve, 100))
                    
                    if (selectedChild && selectedChild.age) {
                      await generateMenuFromAPI({
                        age: selectedChild.age,
                        weight: selectedChild.weight || 8,
                        height: selectedChild.height || 70,
                        allergies: selectedChild.allergies || [],
                        gender: selectedChild.gender || 'laki-laki',
                        region: selectedChild.region || 'Pesisir',
                        childName: selectedChild.name,
                        motherName: user?.email || ''
                      })
                    } else {
                      await generateMenuFromAPI({
                        age: parseInt(guestData.childAge),
                        weight: parseFloat(guestData.childWeight),
                        height: parseFloat(guestData.childHeight),
                        allergies: guestData.allergies,
                        gender: guestData.childGender as 'laki-laki' | 'perempuan',
                        region: guestData.region,
                        childName: guestData.childName,
                        motherName: guestData.motherName
                      })
                    }
                  }}
                  disabled={generatingMenu}
                  className="mt-4 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 font-semibold"
                >
                  {generatingMenu ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                      Mencoba ulang...
                    </>
                  ) : (
                    <>🔄 Coba Lagi Sekarang</>
                  )}
                </Button>
                <p className="text-xs text-orange-700 mt-2">
                  Sistem akan otomatis mencoba beberapa kali jika masih ada masalah
                </p>
              </Card>
            )}

            {/* Menu Recommendations from API */}
            {menuResponse && !generatingMenu && menuResponse.data && (
              <div className="space-y-6">
                {/* Display nutrition requirements */}
                {menuResponse.data.daily_summary && (
                  <Card className="p-6 bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                    <h3 className="text-xl font-bold text-green-900 mb-4">  Kebutuhan Gizi Harian</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-white p-3 rounded-lg shadow">
                        <div className="text-sm text-green-700">Energi</div>
                        <div className="text-2xl font-bold text-green-900">
                          {menuResponse.data.daily_summary.total_energy_kcal}
                        </div>
                        <div className="text-xs text-green-600">kkal</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow">
                        <div className="text-sm text-green-700">Protein</div>
                        <div className="text-2xl font-bold text-green-900">
                          {menuResponse.data.daily_summary.total_protein_g}
                        </div>
                        <div className="text-xs text-green-600">gram</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow">
                        <div className="text-sm text-green-700">Karbohidrat</div>
                        <div className="text-2xl font-bold text-green-900">
                          {menuResponse.data.daily_summary.total_carbs_g}
                        </div>
                        <div className="text-xs text-green-600">gram</div>
                      </div>
                      <div className="bg-white p-3 rounded-lg shadow">
                        <div className="text-sm text-green-700">Lemak</div>
                        <div className="text-2xl font-bold text-green-900">
                          {menuResponse.data.daily_summary.total_fat_g}
                        </div>
                        <div className="text-xs text-green-600">gram</div>
                      </div>
                    </div>
                    {menuResponse.data.daily_summary.akg_compliance && (
                      <div className="mt-4 p-3 bg-white bg-opacity-60 rounded-lg">
                        <p className="text-sm text-green-800">
                          <strong>Kepatuhan AKG:</strong> {menuResponse.data.daily_summary.akg_compliance}
                        </p>
                      </div>
                    )}
                  </Card>
                )}

                {/* Tabel Ringkasan Menu */}
                <Card className="p-4 md:p-6 bg-white border-2 border-eastern-blue-200">
                  <h3 className="text-lg md:text-xl font-bold text-eastern-blue-900 mb-4 text-center">
                      Ringkasan Menu Harian
                  </h3>
                  <div className="overflow-x-auto -mx-2 md:mx-0">
                    <table className="w-full border-collapse">
                      <thead>
                            <tr className="bg-eastern-blue-100">
                              <th className="border border-eastern-blue-300 px-3 md:px-4 py-2 md:py-3 text-left font-bold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">
                                Waktu Makan
                              </th>
                              <th className="border border-eastern-blue-300 px-3 md:px-4 py-2 md:py-3 text-left font-bold text-eastern-blue-900 text-sm md:text-base">
                                Nama Menu
                              </th>
                            </tr>
                          </thead>
                      <tbody>
                        {menuResponse.data.breakfast && (
                          <tr className="hover:bg-orange-50 transition-colors">
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3">
                              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                                <div className="flex items-center gap-1 md:gap-2">
                                
                                  <span className="font-semibold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">Sarapan</span>
                                </div>
                                <span className="text-xs md:text-sm text-eastern-blue-600">({menuResponse.data.breakfast.time})</span>
                              </div>
                            </td>
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3 text-eastern-blue-800 text-sm md:text-base">
                              {menuResponse.data.breakfast.menu_name}
                            </td>
                          </tr>
                        )}
                        {menuResponse.data.morning_snack && (
                          <tr className="hover:bg-green-50 transition-colors">
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3">
                              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                                <div className="flex items-center gap-1 md:gap-2">
                                  
                                  <span className="font-semibold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">Selingan Pagi</span>
                                </div>
                                <span className="text-xs md:text-sm text-eastern-blue-600">({menuResponse.data.morning_snack.time})</span>
                              </div>
                            </td>
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3 text-eastern-blue-800 text-sm md:text-base">
                              {menuResponse.data.morning_snack.menu_name}
                            </td>
                          </tr>
                        )}
                        {menuResponse.data.lunch && (
                          <tr className="hover:bg-yellow-50 transition-colors">
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3">
                              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                                <div className="flex items-center gap-1 md:gap-2">
                              
                                  <span className="font-semibold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">Makan Siang</span>
                                </div>
                                <span className="text-xs md:text-sm text-eastern-blue-600">({menuResponse.data.lunch.time})</span>
                              </div>
                            </td>
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3 text-eastern-blue-800 text-sm md:text-base">
                              {menuResponse.data.lunch.menu_name}
                            </td>
                          </tr>
                        )}
                        {menuResponse.data.afternoon_snack && (
                          <tr className="hover:bg-purple-50 transition-colors">
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3">
                              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                                <div className="flex items-center gap-1 md:gap-2">
                                 
                                  <span className="font-semibold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">Selingan Sore</span>
                                </div>
                                <span className="text-xs md:text-sm text-eastern-blue-600">({menuResponse.data.afternoon_snack.time})</span>
                              </div>
                            </td>
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3 text-eastern-blue-800 text-sm md:text-base">
                              {menuResponse.data.afternoon_snack.menu_name}
                            </td>
                          </tr>
                        )}
                        {menuResponse.data.dinner && (
                          <tr className="hover:bg-blue-50 transition-colors">
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3">
                              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                                <div className="flex items-center gap-1 md:gap-2">
                               
                                  <span className="font-semibold text-eastern-blue-900 text-sm md:text-base whitespace-nowrap">Makan Malam</span>
                                </div>
                                <span className="text-xs md:text-sm text-eastern-blue-600">({menuResponse.data.dinner.time})</span>
                              </div>
                            </td>
                            <td className="border border-eastern-blue-200 px-3 md:px-4 py-2 md:py-3 text-eastern-blue-800 text-sm md:text-base">
                              {menuResponse.data.dinner.menu_name}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs md:text-sm text-eastern-blue-600 mt-4 text-center px-2">
                      Scroll ke bawah untuk melihat detail resep, bahan, dan cara pembuatan
                  </p>
                </Card>

                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-eastern-blue-900 mb-2">
                    Detail Menu & Resep
                  </h2>
                  <p className="text-eastern-blue-700">
                    Bahan, porsi, kandungan gizi, dan cara pembuatan lengkap
                  </p>
                </div>

                {/* Render each meal */}
                {[
                  { meal: menuResponse.data.breakfast, label: 'Sarapan', color: 'border-orange-200 bg-orange-50' },
                  { meal: menuResponse.data.morning_snack, label: 'Selingan Pagi', color: 'border-green-200 bg-green-50' },
                  { meal: menuResponse.data.lunch, label: 'Makan Siang', color: 'border-yellow-200 bg-yellow-50' },
                  { meal: menuResponse.data.afternoon_snack, label: 'Selingan Sore', color: 'border-purple-200 bg-purple-50' },
                  { meal: menuResponse.data.dinner, label: 'Makan Malam', color: 'border-blue-200 bg-blue-50' }
                ].map((mealSlot, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className={`overflow-hidden border-2 ${mealSlot.color} hover:shadow-lg transition-all`}>
                      {/* Header */}
                      <div className="p-4 md:p-5 border-b border-gray-200">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                {mealSlot.label}
                              </span>
                              {mealSlot.meal?.time && (
                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {mealSlot.meal.time}
                                </span>
                              )}
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-eastern-blue-900 break-words">
                              {mealSlot.meal?.menu_name || 'Menu'}
                            </h3>
                          </div>
                          {mealSlot.meal?.nutrition?.energy_kcal && (
                            <div className="text-right flex-shrink-0">
                              <div className="text-2xl font-bold text-eastern-blue-900">
                                {mealSlot.meal.nutrition.energy_kcal}
                              </div>
                              <div className="text-xs text-gray-600">kkal</div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="p-4 md:p-6 space-y-4">
                        {/* Bahan-bahan */}
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <h5 className="font-bold text-eastern-blue-900 mb-3 text-sm uppercase tracking-wide">
                            Bahan-bahan
                          </h5>
                          <div className="space-y-2">
                            {(mealSlot.meal?.ingredients || []).map((ingredient: string, i: number) => (
                              <div key={i} className="flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-eastern-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm text-gray-700 flex-1">{ingredient}</span>
                              </div>
                            ))}
                          </div>
                          {mealSlot.meal?.portion && (
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Porsi: </span>
                              <span className="text-sm text-gray-800 font-medium">{mealSlot.meal.portion}</span>
                            </div>
                          )}
                        </div>

                        {/* Kandungan Gizi */}
                        {mealSlot.meal?.nutrition && (
                          <div className="bg-white p-4 rounded-lg border border-gray-200">
                            <h5 className="font-bold text-eastern-blue-900 mb-3 text-sm uppercase tracking-wide">
                              Informasi Gizi
                            </h5>
                            <div className="grid grid-cols-2 gap-3">
                              {mealSlot.meal.nutrition.energy_kcal && (
                                <div className="text-center p-3 bg-orange-50 rounded-lg">
                                  <div className="text-2xl font-bold text-orange-600">
                                    {mealSlot.meal.nutrition.energy_kcal}
                                  </div>
                                  <div className="text-xs text-gray-600 mt-1">Kalori (kkal)</div>
                                </div>
                              )}
                              {mealSlot.meal.nutrition.protein_g && (
                                <div className="text-center p-3 bg-blue-50 rounded-lg">
                                  <div className="text-2xl font-bold text-blue-600">
                                    {mealSlot.meal.nutrition.protein_g}
                                  </div>
                                  <div className="text-xs text-gray-600 mt-1">Protein (g)</div>
                                </div>
                              )}
                              {mealSlot.meal.nutrition.carbs_g && (
                                <div className="text-center p-3 bg-green-50 rounded-lg">
                                  <div className="text-2xl font-bold text-green-600">
                                    {mealSlot.meal.nutrition.carbs_g}
                                  </div>
                                  <div className="text-xs text-gray-600 mt-1">Karbohidrat (g)</div>
                                </div>
                              )}
                              {mealSlot.meal.nutrition.fat_g && (
                                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                                  <div className="text-2xl font-bold text-yellow-600">
                                    {mealSlot.meal.nutrition.fat_g}
                                  </div>
                                  <div className="text-xs text-gray-600 mt-1">Lemak (g)</div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Cara Pembuatan - Accordion */}
                        {mealSlot.meal?.instructions && Array.isArray(mealSlot.meal.instructions) && mealSlot.meal.instructions.length > 0 && (
                          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                            <button
                              onClick={() => setExpandedInstructions(prev => ({
                                ...prev,
                                [idx]: !prev[idx]
                              }))}
                              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
                            >
                              <h5 className="font-bold text-eastern-blue-900 text-sm uppercase tracking-wide">
                                Cara Pembuatan
                              </h5>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">
                                  {mealSlot.meal.instructions.length} langkah
                                </span>
                                {expandedInstructions[idx] ? (
                                  <ChevronUp className="w-5 h-5 text-eastern-blue-600" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-eastern-blue-600" />
                                )}
                              </div>
                            </button>
                            
                            {expandedInstructions[idx] && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="border-t border-gray-200"
                              >
                                <div className="p-4 space-y-3">
                                  {mealSlot.meal.instructions.map((step: string, i: number) => (
                                    <div key={i} className="flex gap-3">
                                      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-eastern-blue-600 text-white flex items-center justify-center text-sm font-bold">
                                        {i + 1}
                                      </div>
                                      <p className="flex-1 text-sm text-gray-700 leading-relaxed pt-1">
                                        {step}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Rekomendasi Umum */}
            {menuResponse && !generatingMenu && menuResponse.recommendation && (
              <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
                <h3 className="text-lg font-bold text-purple-900 mb-3 uppercase tracking-wide">Rekomendasi Ahli Gizi</h3>
                <p className="text-sm text-purple-900 leading-relaxed whitespace-pre-line">{menuResponse.recommendation}</p>
              </Card>
            )}

            {/* Data summary */}
            <div className="bg-white border-2 border-eastern-blue-200 p-5 rounded-lg mt-6">
              <h4 className="font-bold text-eastern-blue-900 mb-3 text-sm uppercase tracking-wide">Data Profil Anak</h4>
              {user && selectedChild ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Nama</span>
                    <span className="font-semibold text-gray-900">{selectedChild.name}</span>
                  </div>
                  {selectedChild.gender && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Jenis Kelamin</span>
                      <span className="font-semibold text-gray-900">{selectedChild.gender === 'laki-laki' ? 'Laki-laki' : 'Perempuan'}</span>
                    </div>
                  )}
                  {selectedChild.age && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Usia</span>
                      <span className="font-semibold text-gray-900">{selectedChild.age ? formatAgeFromMonths(selectedChild.age) : '-'}</span>
                    </div>
                  )}
                  {selectedChild.weight && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Berat Badan</span>
                      <span className="font-semibold text-gray-900">{selectedChild.weight} kg</span>
                    </div>
                  )}
                  {selectedChild.height && (
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Tinggi Badan</span>
                      <span className="font-semibold text-gray-900">{selectedChild.height} cm</span>
                    </div>
                  )}
                  {selectedChild.allergies && selectedChild.allergies.length > 0 && (
                    <div className="flex justify-between py-2 border-b border-gray-200 md:col-span-2">
                      <span className="text-gray-600">Alergi</span>
                      <span className="font-semibold text-gray-900">{selectedChild.allergies.join(', ')}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Nama Ibu</span>
                    <span className="font-semibold text-gray-900">{guestData.motherName}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Nama Anak</span>
                    <span className="font-semibold text-gray-900">{guestData.childName}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Jenis Kelamin</span>
                    <span className="font-semibold text-gray-900">{guestData.childGender === 'laki-laki' ? 'Laki-laki' : 'Perempuan'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Usia</span>
                    <span className="font-semibold text-gray-900">{guestData.childAge} bulan</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Berat Badan</span>
                    <span className="font-semibold text-gray-900">{guestData.childWeight} kg</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Tinggi Badan</span>
                    <span className="font-semibold text-gray-900">{guestData.childHeight} cm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Tipe Daerah</span>
                    <span className="font-semibold text-gray-900">{regionOptions.find(r => r.value === guestData.region)?.label}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-600">Alergi</span>
                    <span className="font-semibold text-gray-900">{guestData.allergies.length > 0 ? guestData.allergies.join(', ') : 'Tidak ada'}</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // LOGGED IN USER - Show children list
  if (user && guestStep !== 6 && !menuResponse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        {/* Show loading animation when generating for logged in user */}
        <MenuGenerationLoading 
          isVisible={generatingMenu} 
          progress={generationProgress}
          message={generationMessage}
          isSuccess={generationSuccess}
        />
        
        <div className={`container mx-auto max-w-6xl ${generatingMenu ? 'opacity-30 pointer-events-none' : ''}`}>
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
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-8">
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-eastern-blue-900 mb-2">
                  Rekomendasi Menu MPASI
                </h1>
                <p className="text-eastern-blue-700 text-base md:text-lg">
                  Pilih anak untuk mendapatkan rekomendasi menu yang tepat
                </p>
              </div>
              <Link href="/dashboard" className="w-full lg:w-auto flex justify-center">
                <Button className="w-full lg:w-auto bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:from-eastern-blue-600 hover:to-eastern-blue-700">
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
                              {child.age ? formatAgeFromMonths(child.age) : 'Usia belum diisi'}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-eastern-blue-400 group-hover:text-eastern-blue-600 transition-colors" />
                      </div>
                      
                      <div className="space-y-2 text-sm text-eastern-blue-700 mb-4">
                        {child.age && (
                          <div className="flex justify-between">
                            <span>Usia:</span>
                            <span className="font-medium">
                              {child.age ? formatAgeFromMonths(child.age) : '-'}
                            </span>
                          </div>
                        )}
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
                        onClick={(e) => {
                          e.stopPropagation();
                          handleChildSelect(child);
                        }}
                      >
                        Lihat MPASinya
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
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        {/* Show loading animation when generating */}
        <MenuGenerationLoading 
          isVisible={generatingMenu} 
          progress={generationProgress}
          message={generationMessage}
          isSuccess={generationSuccess}
        />
        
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

              {/* Step 2: Nama Anak, Umur & Gender */}
              {guestStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Data Anak untuk {guestData.motherName}</h2>
                    <p className="text-eastern-blue-700">Masukkan informasi dasar anak</p>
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
                      Jenis Kelamin
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setGuestData(prev => ({ ...prev, childGender: 'laki-laki' }))}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                          guestData.childGender === 'laki-laki'
                            ? 'bg-blue-500 border-blue-500 text-white'
                            : 'border-eastern-blue-200 text-eastern-blue-700 hover:border-eastern-blue-400'
                        }`}
                      >
                        👦 Laki-laki
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuestData(prev => ({ ...prev, childGender: 'perempuan' }))}
                        className={`py-3 px-4 rounded-xl border-2 font-semibold transition-all ${
                          guestData.childGender === 'perempuan'
                            ? 'bg-pink-500 border-pink-500 text-white'
                            : 'border-eastern-blue-200 text-eastern-blue-700 hover:border-eastern-blue-400'
                        }`}
                      >
                        👧 Perempuan
                      </button>
                    </div>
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

                  {/* Custom allergy input */}
                  <div className="mt-4">
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Tambahkan Alergi Lain (opsional)
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        placeholder="Contoh: gluten, kucing"
                        className="flex-1 px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none bg-eastern-blue-50"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            const newAllergy = e.currentTarget.value.trim();
                            if (!guestData.allergies.includes(newAllergy)) {
                              setGuestData(prev => ({
                                ...prev,
                                allergies: [...prev.allergies, newAllergy]
                              }));
                            }
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                      <Button
                        type="button"
                        onClick={(e) => {
                          const input = e.currentTarget.parentElement?.querySelector('input');
                          if (input && input.value.trim()) {
                            const newAllergy = input.value.trim();
                            if (!guestData.allergies.includes(newAllergy)) {
                              setGuestData(prev => ({
                                ...prev,
                                allergies: [...prev.allergies, newAllergy]
                              }));
                            }
                            input.value = '';
                          }
                        }}
                        className="bg-eastern-blue-500 hover:bg-eastern-blue-600 sm:mt-0 mt-2"
                      >
                        Tambah
                      </Button>
                    </div>
                  </div>

                  {/* Display added custom allergies */}
                  {guestData.allergies.some(allergy => !allergyOptions.includes(allergy)) && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-eastern-blue-800 mb-2">Alergi yang ditambahkan:</p>
                      <div className="flex flex-wrap gap-2">
                        {guestData.allergies
                          .filter(allergy => !allergyOptions.includes(allergy))
                          .map((allergy, idx) => (
                            <div 
                              key={`custom-${idx}`} 
                              className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full flex items-center text-sm"
                            >
                              <span>{allergy}</span>
                              <button 
                                type="button"
                                onClick={() => {
                                  setGuestData(prev => ({
                                    ...prev,
                                    allergies: prev.allergies.filter(a => a !== allergy)
                                  }));
                                }}
                                className="ml-2 text-orange-600 hover:text-orange-800"
                              >
                                ×
                              </button>
                            </div>
                          ))
                        }
                      </div>
                    </div>
                  )}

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
                    <h2 className="text-3xl font-bold text-eastern-blue-900 mb-2">Lokasi Tinggal</h2>
                    <p className="text-eastern-blue-700">Pilih tipe daerah untuk rekomendasi makanan lokal</p>
                  </div>

                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-3">
                      Tipe Daerah Tempat Tinggal
                    </label>
                    <div className="space-y-3">
                      {regionOptions.map((region) => (
                        <label
                          key={region.value}
                          className="flex items-center p-3 border-2 border-eastern-blue-200 rounded-lg cursor-pointer hover:bg-eastern-blue-50"
                        >
                          <input
                            type="radio"
                            name="region"
                            value={region.value}
                            checked={guestData.region === region.value}
                            onChange={handleGuestInputChange}
                            className="w-4 h-4 text-eastern-blue-600 cursor-pointer"
                          />
                          <span className="ml-3 text-lg">{region.icon}</span>
                          <div className="ml-2">
                            <span className="font-semibold text-eastern-blue-900">{region.label}</span>
                            <span className="text-sm text-eastern-blue-600 ml-2">- {region.description}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-eastern-blue-600 mt-2">Pilih salah satu tipe daerah untuk rekomendasi bahan makanan yang sesuai</p>
                  </div>

                  <div className="bg-eastern-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-eastern-blue-900 mb-2">  Ringkasan Data:</h4>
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
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-12">
              <Button
                onClick={handleGuestBack}
                disabled={guestStep === 1}
                variant="outline"
                className="flex-1 py-3 border-eastern-blue-300 text-eastern-blue-600 hover:bg-eastern-blue-50 disabled:opacity-50 bg-transparent sm:mt-0"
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

  return null
}

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
            <p className="text-eastern-blue-600">Memuat...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main export wrapped in Suspense
export default function MenuPlanPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <MenuPlanContent />
    </Suspense>
  )
}
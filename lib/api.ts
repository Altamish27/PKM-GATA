// API Service untuk koneksi ke RAG Backend
// Using Next.js API route as proxy to avoid CORS issues
const API_BASE_URL = '/api' // Next.js API route that proxies to backend
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'https://giziasisten.azurewebsites.net'

// Types matching backend models
export interface UserProfile {
  umur_bulan: number
  berat_badan: number
  tinggi_badan: number
  jenis_kelamin: 'laki-laki' | 'perempuan'
  tempat_tinggal: string
  alergi?: string[]
  aktivitas?: 'rendah' | 'sedang' | 'tinggi'
}

export interface MenuPlanRequest {
  user_profile: UserProfile
  jumlah_hari?: number
  preferensi_tambahan?: string
}

export interface Meal {
  waktu: string
  menu: string
  bahan: string[]
  porsi: string
  kalori?: number
  protein?: number
  cara_membuat?: string
}

export interface MealPlan {
  hari: number
  pagi: Meal
  selingan_pagi: Meal
  siang: Meal
  selingan_sore: Meal
  malam: Meal
  total_kalori?: number
  catatan?: string
}

// New API Response Types from Ragny's API
export interface NutritionInfo {
  energy_kcal: number
  protein_g: number
  carbs_g: number
  fat_g: number
}

export interface MealDetail {
  time: string
  menu_name: string
  ingredients: string[]
  portion: string
  instructions: string[]
  nutrition: NutritionInfo
}

export interface DailySummary {
  total_energy_kcal: number
  total_protein_g: number
  total_carbs_g: number
  total_fat_g: number
  akg_requirement: string
  akg_compliance: string
}

export interface DailyRecommendation {
  breakfast?: MealDetail
  morning_snack?: MealDetail
  lunch?: MealDetail
  afternoon_snack?: MealDetail
  dinner?: MealDetail
  daily_summary?: DailySummary
  recommendation?: string
}

export interface RagnyAPIResponse {
  status: string
  data: DailyRecommendation
}

// Backend `rag-backend-pkm_amli` returns a flexible structure (depends on RAG service).
// We'll accept any and consumers can adapt as needed.
export type MenuPlanResponse = RagnyAPIResponse | any

/**
 * Helper: Retry fetch with exponential backoff
 */
async function fetchWithRetry(
  url: string, 
  options: RequestInit, 
  maxRetries: number = 3,
  baseDelay: number = 3000
): Promise<Response> {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      const response = await fetch(url, options)
      
      // If 503, 504, or 502 and not last retry, wait and retry (Azure cold start)
      if ((response.status === 503 || response.status === 504 || response.status === 502) && i < maxRetries) {
        const delay = baseDelay * Math.pow(2, i)
        console.log(`⏳ [API] Backend Azure cold start detected (${response.status}). Retrying after ${delay}ms (attempt ${i + 1}/${maxRetries})...`)
        await new Promise(resolve => setTimeout(resolve, delay))
        continue
      }
      
      return response
    } catch (error) {
      if (i === maxRetries) throw error
      
      const delay = baseDelay * Math.pow(2, i)
      console.log(`⏳ [API] Network error, retrying after ${delay}ms...`)
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
  
  throw new Error('Max retries reached')
}

/**
 * Generate menu plan MPASI dari Ragny's RAG backend (via Next.js API route)
 */
export async function generateMenuPlan(request: MenuPlanRequest): Promise<MenuPlanResponse> {
  console.log('📡 [API] Calling generateMenuPlan via Next.js API route...')
  console.log('   URL:', `${API_BASE_URL}/generate-menu`)
  console.log('   Backend URL:', BACKEND_URL)
  console.log('   Method: POST')

  // Map frontend request shape to backend MenuGenerationRequest
  const payload = {
    umur_bulan: request.user_profile.umur_bulan,
    berat_badan: request.user_profile.berat_badan,
    tinggi_badan: request.user_profile.tinggi_badan,
    jenis_kelamin: request.user_profile.jenis_kelamin,
    tempat_tinggal: request.user_profile.tempat_tinggal,
    alergi: request.user_profile.alergi || [],
    model_type: 'gemini',
    model_name: 'string',
  }

  try {
    const startTime = Date.now()

    console.log('📤 [API] Mengirim request ke Next.js API route...')
    console.log('   Payload:', JSON.stringify(payload, null, 2))
    
    // Call Next.js API route with retry logic for 503 errors
    const response = await fetchWithRetry(`${API_BASE_URL}/generate-menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    console.log(`📥 [API] Response status: ${response.status} ${response.statusText}`)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('❌ [API] Request gagal:', errorData)
      
      // Handle specific error cases
      let errorMessage = errorData.detail || errorData.error || `HTTP error! status: ${response.status}`
      
      // Clean up Azure error HTML if present
      if (typeof errorMessage === 'string' && errorMessage.includes('<div')) {
        errorMessage = 'Backend API sedang tidak tersedia. Silakan coba beberapa saat lagi.'
      }
      
      // Add specific messages for common status codes
      if (response.status === 503) {
        errorMessage = 'Layanan backend sedang tidak tersedia (503). Azure sedang cold start. Silakan tunggu 30 detik dan coba lagi.'
      } else if (response.status === 504) {
        errorMessage = 'Request timeout (504). Backend Azure membutuhkan waktu untuk warm up. Silakan coba lagi - biasanya berhasil di percobaan kedua.'
      } else if (response.status === 502) {
        errorMessage = 'Gateway error (502). Backend Azure sedang starting up. Tunggu 30 detik dan coba lagi.'
      } else if (response.status >= 500) {
        errorMessage = `Server error (${response.status}). Backend sedang warm up. Coba lagi dalam beberapa detik.`
      }
      
      throw new Error(errorMessage)
    }

    const data = await response.json()
    const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2)

    console.log(`✅ [API] Response berhasil diterima dalam ${elapsedTime} detik`)
    console.log('   Status:', data.status)
    console.log('   Data keys:', Object.keys(data.data || {}))
    
    // Validate response structure
    if (data.status === 'success' && data.data) {
      console.log('✅ [API] Response valid dengan format Ragny API')
      // Log meal types present
      const meals = ['breakfast', 'morning_snack', 'lunch', 'afternoon_snack', 'dinner']
      meals.forEach(meal => {
        if (data.data[meal]) {
          console.log(`   ✓ ${meal}: ${data.data[meal].menu_name}`)
        }
      })
    }

    // Return raw backend response. Components can map to their UI model if needed.
    return data
  } catch (error) {
    console.error('❌ [API] Error generating menu plan:', error)
    throw error
  }
}

/**
 * Health check endpoint for Ragny's API (via Next.js API route)
 */
export async function checkAPIHealth(): Promise<any> {
  console.log('🏥 [API] Checking API status via Next.js route...')
  console.log('   URL:', `${API_BASE_URL}/generate-menu`)

  try {
    // Call Next.js API route GET endpoint
    const response = await fetch(`${API_BASE_URL}/generate-menu`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })

    console.log(`📥 [API] Status endpoint returned: ${response.status}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ [API] API status:', data)
    return data
  } catch (error) {
    console.error('❌ [API] API status check failed:', error)
    throw error
  }
}

/**
 * Helper: Convert Child data to UserProfile
 */
export function childToUserProfile(
  childAge: number,
  weight: number | null,
  height: number | null,
  allergies: string[] | null,
  gender: 'laki-laki' | 'perempuan' | null = null,
  region: string = 'Jakarta'
): UserProfile {
  return {
    umur_bulan: childAge,
    berat_badan: weight || 8.0, // default weight if not provided
    tinggi_badan: height || 70.0, // default height if not provided
    jenis_kelamin: gender || 'laki-laki', // Use from database or default
    tempat_tinggal: region,
    alergi: allergies || [],
    aktivitas: 'sedang',
  }
}

/**
 * Helper: Calculate age in months from birth date
 */
export function calculateAgeInMonths(birthDate: string): number {
  const today = new Date()
  const birth = new Date(birthDate)
  const months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth())
  return months
}

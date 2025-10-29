// API Service untuk koneksi ke RAG Backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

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

export interface MenuPlanResponse {
  status: string
  user_profile: UserProfile
  kebutuhan_gizi: {
    energi: number
    protein: number
    lemak: number
    kalsium: number
  }
  menu_plan: MealPlan[]
  rekomendasi_umum: string
}

/**
 * Generate menu plan MPASI dari RAG backend
 */
export async function generateMenuPlan(request: MenuPlanRequest): Promise<MenuPlanResponse> {
  console.log('📡 [API] Calling generateMenuPlan...')
  console.log('   URL:', `${API_BASE_URL}/api/menu-plan`)
  console.log('   Method: POST')
  
  try {
    const startTime = Date.now()
    
    console.log('📤 [API] Mengirim request...')
    const response = await fetch(`${API_BASE_URL}/api/menu-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    console.log(`📥 [API] Response status: ${response.status} ${response.statusText}`)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('❌ [API] Request gagal:', errorData)
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(2)
    
    console.log(`✅ [API] Response berhasil diterima dalam ${elapsedTime} detik`)
    console.log('   Status:', data.status)
    console.log('   Menu plans:', data.menu_plan?.length || 0, 'hari')
    
    return data
  } catch (error) {
    console.error('❌ [API] Error generating menu plan:', error)
    throw error
  }
}

/**
 * Health check endpoint
 */
export async function checkAPIHealth(): Promise<{ status: string; service: string; version: string }> {
  console.log('🏥 [API] Checking backend health...')
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`)
    
    console.log(`📥 [API] Health check status: ${response.status}`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    console.log('✅ [API] Backend is healthy:', data)
    return data
  } catch (error) {
    console.error('❌ [API] Backend health check failed:', error)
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

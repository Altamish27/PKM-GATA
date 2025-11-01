import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Debug environment variables
console.log('Supabase URL:', supabaseUrl ? `${supabaseUrl.substring(0, 30)}...` : 'NOT SET')
console.log('Supabase Key:', supabaseAnonKey ? 'SET' : 'NOT SET')

// Create a client for browser usage
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createBrowserClient(supabaseUrl, supabaseAnonKey)
  : createBrowserClient('https://placeholder.supabase.co', 'placeholder-key')

// Test database connection
export const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('count')
      .limit(1)
    
    console.log('Database connection test:', { data, error })
    return { success: !error, error }
  } catch (error) {
    console.error('Connection test failed:', error)
    return { success: false, error }
  }
}

// Database Types
export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  created_at: string
  updated_at: string
}

export interface Child {
  id: string
  profile_id: string
  name: string
  birth_date?: string
  gender: 'laki-laki' | 'perempuan' | null
  weight: number | null
  height: number | null
  allergies: string[] | null
  region: string | null
  age: number | null
  created_at: string
  updated_at: string
}

export interface MenuHistory {
  id: string
  profile_id: string
  child_id: string
  menu_data: any // Full menu response from API
  generated_at: string
  date_for: string
  child_snapshot: {
    name: string
    age: number
    weight: number
    height: number
    gender: 'laki-laki' | 'perempuan'
    allergies: string[]
    region: string
  }
  is_favorite: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

// Database functions
export const createProfile = async (userId: string, fullName: string, email: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .insert([
      { 
        id: userId, 
        full_name: fullName, 
        email: email 
      }
    ])
    .select()
  
  return { data, error }
}

export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  
  return { data, error }
}

export const getChildren = async (profileId: string) => {
  const { data, error } = await supabase
    .from('children')
    .select('*')
    .eq('profile_id', profileId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

export const getChildById = async (childId: string) => {
  const { data, error } = await supabase
    .from('children')
    .select('*')
    .eq('id', childId)
    .single()
  
  return { data, error }
}

export const createChild = async (childData: Omit<Child, 'id' | 'created_at' | 'updated_at'>) => {
  try {
    console.log('Creating child with data:', childData) // Debug log
    
    // Pastikan data sesuai dengan skema database
    const dataToInsert = {
      profile_id: childData.profile_id,
      name: childData.name,
      gender: childData.gender,
      weight: childData.weight,
      height: childData.height,
      allergies: childData.allergies || [],
      region: childData.region || 'Jakarta',
      age: childData.age
      // birth_date tidak wajib berdasarkan skema
    }
    
    const { data, error } = await supabase
      .from('children')
      .insert([dataToInsert])
      .select()
      .single()
    
    if (error) {
      console.error('Supabase createChild error:', error)
      
      // Handle specific error types
      if (error.code === 'PGRST116') {
        return { data: null, error: { ...error, message: 'Tabel children tidak ditemukan. Periksa konfigurasi database.' } }
      }
      
      if (error.code === '42501') {
        return { data: null, error: { ...error, message: 'Akses ditolak. Periksa pengaturan RLS di Supabase.' } }
      }
      
      if (error.message.includes('JWT')) {
        return { data: null, error: { ...error, message: 'Session expired. Silakan login ulang.' } }
      }

      if (error.code === '23503') {
        return { data: null, error: { ...error, message: 'User profile tidak ditemukan. Silakan logout dan login kembali.' } }
      }
    }
    
    console.log('Child created successfully:', data) // Debug log
    return { data, error }
    
  } catch (error) {
    console.error('Network or client error:', error)
    return { 
      data: null, 
      error: { 
        message: 'Gagal terhubung ke database. Periksa koneksi internet.',
        details: error
      } 
    }
  }
}

export const updateChild = async (childId: string, updates: Partial<Child>) => {
  const { data, error } = await supabase
    .from('children')
    .update(updates)
    .eq('id', childId)
    .select()
    .single()
  
  return { data, error }
}

export const deleteChild = async (childId: string) => {
  const { error } = await supabase
    .from('children')
    .delete()
    .eq('id', childId)
  
  return { error }
}

// ============================================
// MENU HISTORY FUNCTIONS
// ============================================

/**
 * Menyimpan menu yang sudah di-generate ke database
 */
export const saveMenuHistory = async (
  profileId: string,
  childId: string,
  menuData: any,
  childSnapshot: {
    name: string
    age: number
    weight: number
    height: number
    gender: 'laki-laki' | 'perempuan'
    allergies: string[]
    region: string
  },
  dateFor?: string
) => {
  try {
    const dataToInsert = {
      profile_id: profileId,
      child_id: childId,
      menu_data: menuData,
      child_snapshot: childSnapshot,
      date_for: dateFor || new Date().toISOString().split('T')[0], // Default to today
      is_favorite: false,
      notes: null
    }

    console.log('[MENU-HISTORY] Saving menu to history:', {
      profileId,
      childId,
      childName: childSnapshot.name,
      dateFor: dataToInsert.date_for
    })

    const { data, error } = await supabase
      .from('menu_history')
      .insert([dataToInsert])
      .select()
      .single()

    if (error) {
      console.error('[MENU-HISTORY] Error saving menu:', error)
      return { data: null, error }
    }

    console.log('[MENU-HISTORY] Menu saved successfully, ID:', data.id)
    return { data, error: null }
  } catch (error) {
    console.error('[MENU-HISTORY] Unexpected error:', error)
    return {
      data: null,
      error: {
        message: 'Gagal menyimpan menu ke database',
        details: error
      }
    }
  }
}

/**
 * Mendapatkan semua menu history untuk user
 */
export const getMenuHistory = async (profileId: string, limit: number = 20) => {
  const { data, error } = await supabase
    .from('menu_history')
    .select('*')
    .eq('profile_id', profileId)
    .order('generated_at', { ascending: false })
    .limit(limit)

  return { data, error }
}

/**
 * Mendapatkan menu history untuk child tertentu
 */
export const getMenuHistoryByChild = async (childId: string, limit: number = 20) => {
  const { data, error } = await supabase
    .from('menu_history')
    .select('*')
    .eq('child_id', childId)
    .order('generated_at', { ascending: false })
    .limit(limit)

  return { data, error }
}

/**
 * Mendapatkan menu favorite
 */
export const getFavoriteMenus = async (profileId: string) => {
  const { data, error } = await supabase
    .from('menu_history')
    .select('*')
    .eq('profile_id', profileId)
    .eq('is_favorite', true)
    .order('generated_at', { ascending: false })

  return { data, error }
}

/**
 * Mendapatkan satu menu history berdasarkan ID
 */
export const getMenuHistoryById = async (menuId: string) => {
  const { data, error } = await supabase
    .from('menu_history')
    .select('*')
    .eq('id', menuId)
    .single()

  return { data, error }
}

/**
 * Update menu history (untuk favorite, notes, dll)
 */
export const updateMenuHistory = async (
  menuId: string,
  updates: {
    is_favorite?: boolean
    notes?: string
  }
) => {
  const { data, error } = await supabase
    .from('menu_history')
    .update(updates)
    .eq('id', menuId)
    .select()
    .single()

  return { data, error }
}

/**
 * Toggle favorite status
 */
export const toggleMenuFavorite = async (menuId: string, currentStatus: boolean) => {
  return updateMenuHistory(menuId, { is_favorite: !currentStatus })
}

/**
 * Hapus menu history
 */
export const deleteMenuHistory = async (menuId: string) => {
  const { error } = await supabase
    .from('menu_history')
    .delete()
    .eq('id', menuId)

  return { error }
}

/**
 * Mendapatkan statistik menu history
 */
export const getMenuHistoryStats = async (profileId: string) => {
  try {
    // Total menu
    const { count: totalCount, error: totalError } = await supabase
      .from('menu_history')
      .select('*', { count: 'exact', head: true })
      .eq('profile_id', profileId)

    // Favorite menu
    const { count: favoriteCount, error: favoriteError } = await supabase
      .from('menu_history')
      .select('*', { count: 'exact', head: true })
      .eq('profile_id', profileId)
      .eq('is_favorite', true)

    // Menu this month
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    const { count: thisMonthCount, error: monthError } = await supabase
      .from('menu_history')
      .select('*', { count: 'exact', head: true })
      .eq('profile_id', profileId)
      .gte('generated_at', startOfMonth.toISOString())

    if (totalError || favoriteError || monthError) {
      console.error('Error getting stats:', { totalError, favoriteError, monthError })
    }

    return {
      total: totalCount || 0,
      favorites: favoriteCount || 0,
      thisMonth: thisMonthCount || 0,
      error: totalError || favoriteError || monthError
    }
  } catch (error) {
    console.error('Error in getMenuHistoryStats:', error)
    return {
      total: 0,
      favorites: 0,
      thisMonth: 0,
      error
    }
  }
}
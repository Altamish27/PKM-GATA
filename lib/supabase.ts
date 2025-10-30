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
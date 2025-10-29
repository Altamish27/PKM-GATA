import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Create a dummy client if env vars are missing (for build time)
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'placeholder-key')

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
  birth_date: string
  gender: 'laki-laki' | 'perempuan' | null
  weight: number | null
  height: number | null
  allergies: string[] | null
  region: string | null
  age: number | null
  created_at: string
  updated_at: string
}

export interface MealPlan {
  id: string
  child_id: string
  date: string
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  food_name: string
  ingredients: string[] | null
  nutrition_info: any | null
  instructions: string | null
  image_url: string | null
  created_at: string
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
  const { data, error } = await supabase
    .from('children')
    .insert([childData])
    .select()
    .single()
  
  return { data, error }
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
"use client"

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { User, AuthError, Session } from '@supabase/supabase-js'
import { supabase, Profile, createProfile, getProfile } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  profile: Profile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const fetchProfile = async (userId: string) => {
      try {
        const { data, error } = await getProfile(userId)
        if (error) {
          console.warn('Profile fetch error (non-critical):', error.message)
          return // Don't throw, just continue
        }
        if (mounted) {
          setProfile(data)
        }
      } catch (error) {
        console.warn('Profile fetch failed (non-critical):', error)
        // Continue anyway - profile is optional
      }
    }

    const initializeAuth = async () => {
      try {
        console.log('[AUTH] Initializing...')
        const { data: { session } } = await supabase.auth.getSession()
        
        if (!mounted) return

        console.log('[AUTH] Session found:', !!session?.user)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          // Fetch profile but don't block on it
          fetchProfile(session.user.id).catch(() => {
            console.log('[AUTH] Profile fetch failed, continuing without profile')
          })
        }
        
        // Always set loading to false after getting session
        if (mounted) {
          setLoading(false)
          console.log('[AUTH] Initialization complete, loading = false')
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
        if (mounted) {
          setLoading(false)
        }
      }
    }

    initializeAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: string, session: Session | null) => {
        if (!mounted) return
        
        console.log('[AUTH] State changed:', event)
        
        // Only update on meaningful events
        if (event === 'SIGNED_OUT') {
          setUser(null)
          setProfile(null)
        } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          setUser(session?.user ?? null)
          if (session?.user) {
            fetchProfile(session.user.id).catch(() => {})
          }
        }
        // Ignore INITIAL_SESSION to prevent duplicate processing
      }
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, []) // Empty dependency array - run once on mount

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { error }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    // Create profile manually if signup is successful
    if (data.user && !error) {
      await createProfile(data.user.id, fullName, email)
    }

    return { error }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
  }), [user, profile, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
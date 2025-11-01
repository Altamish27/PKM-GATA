"use client"

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'
import { ProtectedRoute } from '@/components/protected-route'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import { createChild, saveMenuHistory } from '@/lib/supabase'

// Safe localStorage helper
const safeLocalStorage = {
  getItem: (key: string) => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(key)
    }
    return null
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key)
    }
  }
}

function LoginPageContent() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [pendingSaveInfo, setPendingSaveInfo] = useState<string>('')
  
  const { signIn, user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Check if there's pending menu save
  useEffect(() => {
    const hasPendingSave = searchParams.get('pendingSave') === 'true'
    if (hasPendingSave) {
      const pending = safeLocalStorage.getItem('gata_pending_menu_save')
      if (pending) {
        try {
          const data = JSON.parse(pending)
          setPendingSaveInfo(`Menu MPASI untuk ${data.childData.name} akan otomatis tersimpan setelah login`)
        } catch (error) {
          console.error('Error parsing pending save:', error)
        }
      }
    }
  }, [searchParams])

  // Process pending save after successful login
  useEffect(() => {
    const processPendingSave = async () => {
      if (!user) return

      const pendingSave = safeLocalStorage.getItem('gata_pending_menu_save')
      if (!pendingSave) return

      try {
        console.log('📝 [LOGIN] Processing pending menu save...')
        const data = JSON.parse(pendingSave)

        // Create child first
        const childResult = await createChild({
          profile_id: user.id,
          name: data.childData.name,
          age: data.childData.age,
          weight: data.childData.weight,
          height: data.childData.height,
          gender: data.childData.gender,
          allergies: data.childData.allergies,
          region: data.childData.region
        })

        if (childResult.error) {
          console.error('❌ [LOGIN] Error creating child:', childResult.error)
          return
        }

        console.log('✅ [LOGIN] Child created:', childResult.data?.id)

        // Save menu history
        if (childResult.data) {
          const menuResult = await saveMenuHistory(
            user.id,
            childResult.data.id,
            data.menuResponse,
            data.childData
          )

          if (menuResult.error) {
            console.error('❌ [LOGIN] Error saving menu:', menuResult.error)
          } else {
            console.log('✅ [LOGIN] Menu saved successfully:', menuResult.data?.id)
            // Clear pending save
            safeLocalStorage.removeItem('gata_pending_menu_save')
            // Redirect to menu plan
            router.push(`/menu-plan?childId=${childResult.data.id}`)
          }
        }
      } catch (error) {
        console.error('❌ [LOGIN] Error processing pending save:', error)
      }
    }

    processPendingSave()
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await signIn(email, password)
    
    if (error) {
      setError('Email atau password salah')
      setLoading(false)
    } else {
      // Don't redirect yet if there's pending save - useEffect will handle it
      const hasPendingSave = safeLocalStorage.getItem('gata_pending_menu_save')
      if (!hasPendingSave) {
        router.push('/dashboard')
      }
      // If has pending save, useEffect will process it and redirect
    }
    
    setLoading(false)
  }

  return (
    <ProtectedRoute requireAuth={false}>
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-eastern-blue-50 via-white to-eastern-blue-100 pt-20 pb-10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-md mx-auto"
          >
            <Card className="bg-white shadow-2xl border-2 border-eastern-blue-100 rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center">
                  <Image
                    src="/logo/logo.png"
                    alt="GATA Logo"
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Selamat Datang Kembali</h1>
                <p className="text-eastern-blue-100">Masuk ke akun GATA Anda</p>
              </div>

              {/* Form */}
              <div className="p-8">
                {pendingSaveInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg mb-6"
                  >
                    ℹ️ {pendingSaveInfo}
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6"
                  >
                    {error}
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-eastern-blue-400" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 focus:border-transparent"
                        placeholder="masukkan email Anda"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-eastern-blue-400" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-12 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 focus:border-transparent"
                        placeholder="masukkan password Anda"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-eastern-blue-400" />
                        ) : (
                          <Eye className="h-5 w-5 text-eastern-blue-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Memproses...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        Masuk
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </div>
                    )}
                  </Button>
                </form>

                {/* Register Link */}
                <div className="mt-6 text-center">
                  <p className="text-eastern-blue-700">
                    Belum punya akun?{' '}
                    <Link 
                      href="/register" 
                      className="text-eastern-blue-600 font-semibold hover:text-eastern-blue-800 transition-colors"
                    >
                      Daftar sekarang
                    </Link>
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </main>
    </ProtectedRoute>
  )
}

// Wrap in Suspense for useSearchParams
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoginPageContent />
    </Suspense>
  )
}
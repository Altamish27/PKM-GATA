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
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react'
import { createChild, saveMenuHistory } from '@/lib/supabase'

// Safe localStorage helper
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

function RegisterPageContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [pendingSaveInfo, setPendingSaveInfo] = useState<string>('')
  
  const { signUp, user } = useAuth()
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
          setPendingSaveInfo(`Menu MPASI untuk ${data.childData.name} akan otomatis tersimpan setelah registrasi`)
        } catch (error) {
          console.error('Error parsing pending save:', error)
        }
      }
    }
  }, [searchParams])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validasi
    if (formData.password !== formData.confirmPassword) {
      setError('Password tidak cocok')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('Password minimal 6 karakter')
      setLoading(false)
      return
    }

    const { error: signUpError } = await signUp(formData.email, formData.password, formData.name)
    
    if (signUpError) {
      setError('Terjadi kesalahan saat mendaftar. Coba lagi.')
      setLoading(false)
      return
    }

    // Check if there's pending menu save
    const pendingSave = safeLocalStorage.getItem('gata_pending_menu_save')
    if (pendingSave) {
      console.log('📝 [REGISTER] Pending menu save detected, will be processed after login')
      // Keep pending save in localStorage, will be processed after login
      router.push('/login?pendingSave=true')
    } else {
      router.push('/login')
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
              <h1 className="text-2xl font-bold text-white mb-2">Bergabung dengan GATA</h1>
              <p className="text-eastern-blue-100">Daftar untuk mengatur nutrisi si kecil</p>
            </div>

            {/* Form */}
            <div className="p-8">
              {pendingSaveInfo && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg mb-6"
                >
                  <p className="text-sm font-medium">💾 {pendingSaveInfo}</p>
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
                {/* Name */}
                <div>
                  <label className="block text-eastern-blue-900 font-semibold mb-2">
                    Nama Lengkap
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-eastern-blue-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 focus:border-transparent"
                      placeholder="Masukkan nama lengkap Anda"
                      required
                    />
                  </div>
                </div>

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
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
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
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-12 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 focus:border-transparent"
                      placeholder="Minimal 6 karakter"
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

                {/* Confirm Password */}
                <div>
                  <label className="block text-eastern-blue-900 font-semibold mb-2">
                    Konfirmasi Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-eastern-blue-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full pl-10 pr-12 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 focus:border-transparent"
                      placeholder="Ulangi password Anda"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showConfirmPassword ? (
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
                      Daftar Sekarang
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </div>
                  )}
                </Button>
              </form>

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-eastern-blue-700">
                  Sudah punya akun?{' '}
                  <Link 
                    href="/login" 
                    className="text-eastern-blue-600 font-semibold hover:text-eastern-blue-800 transition-colors"
                  >
                    Masuk sekarang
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

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-eastern-blue-50 via-white to-eastern-blue-100 pt-20 pb-10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
          <p className="text-eastern-blue-600">Memuat...</p>
        </div>
      </main>
    }>
      <RegisterPageContent />
    </Suspense>
  )
}
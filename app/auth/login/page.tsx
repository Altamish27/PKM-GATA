"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulasi validasi login
    setTimeout(() => {
      // Cek apakah email sudah diverifikasi (simulasi)
      const isEmailVerified = true // Di production, cek dari API

      if (!isEmailVerified) {
        setError("Email Anda belum diverifikasi. Silakan cek inbox email Anda.")
        setIsLoading(false)
        return
      }

      // Cek kredensial (simulasi)
      if (formData.email && formData.password) {
        // Di production, kirim ke API dan cek respons
        console.log("Login:", formData)

        // Simulasi cek tipe user dan redirect sesuai DFD
        // Setelah login, user akan diarahkan ke dashboard untuk mengecek:
        // 1. Apakah biodata sudah lengkap?
        // 2. Apakah pembayaran sudah terverifikasi?
        // 3. Apakah sudah memilih lomba?

        router.push("/dashboard")
      } else {
        setError("Email atau password salah!")
        setIsLoading(false)
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-dinamik-dark/90 backdrop-blur-sm border-dinamik-lime/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-dinamik-lime to-dinamik-green rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-dinamik-dark font-bold text-2xl">D</span>
            </div>
            <CardTitle className="text-2xl text-white">Selamat Datang Kembali</CardTitle>
            <CardDescription className="text-gray-400">
              Login ke akun DINAMIK Anda untuk melanjutkan pendaftaran
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6 bg-red-500/10 border-red-500/20">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-red-400">{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email" className="text-gray-300">
                  Email
                </Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-300">
                  Password
                </Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Masukkan password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={formData.remember}
                    onCheckedChange={(checked: boolean) => setFormData({ ...formData, remember: checked })}
                    className="border-dinamik-lime/30 data-[state=checked]:bg-dinamik-lime data-[state=checked]:border-dinamik-lime"
                    disabled={isLoading}
                  />
                  <label htmlFor="remember" className="text-sm text-gray-300 cursor-pointer select-none">
                    Ingat saya
                  </label>
                </div>
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-dinamik-lime hover:underline hover:text-dinamik-green transition-colors"
                >
                  Lupa password?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold hover:opacity-90 py-6 text-base disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="mr-2 w-5 h-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 w-5 h-5" />
                    Login
                  </>
                )}
              </Button>
            </form>

            {/* Info Box */}
            <div className="mt-6 bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg p-4">
              <p className="text-sm text-gray-300 text-center">
                <strong className="text-dinamik-lime">Setelah login:</strong>
                <br />
                Anda dapat melengkapi biodata, upload bukti pembayaran, dan memilih kategori lomba
              </p>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                Belum punya akun?{" "}
                <Link
                  href="/auth/register"
                  className="text-dinamik-lime hover:underline font-medium hover:text-dinamik-green transition-colors"
                >
                  Daftar sekarang
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

function RefreshCw({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  )
}

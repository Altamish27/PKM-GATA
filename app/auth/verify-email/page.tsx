"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, RefreshCw, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || "user@email.com"
  const type = searchParams.get("type") || "student"

  const [resending, setResending] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const [canResend, setCanResend] = useState(false)

  useEffect(() => {
    if (countdown > 0 && !canResend) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (countdown === 0) {
      setCanResend(true)
    }
  }, [countdown, canResend])

  const handleResend = () => {
    setResending(true)
    // Simulasi pengiriman email
    setTimeout(() => {
      setResending(false)
      setCountdown(60)
      setCanResend(false)
      alert("Email verifikasi telah dikirim ulang!")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <Card className="bg-dinamik-dark/90 backdrop-blur-sm border-dinamik-lime/20 text-center">
          <CardHeader>
            <div className="w-24 h-24 bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-dinamik-lime/30">
              <Mail className="w-12 h-12 text-dinamik-lime" />
            </div>
            <CardTitle className="text-3xl text-white mb-2">Verifikasi Email Anda</CardTitle>
            <CardDescription className="text-gray-400 text-base">
              Link verifikasi telah dikirim ke email Anda
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Email Display */}
            <div className="bg-dinamik-teal/30 border border-dinamik-lime/30 rounded-lg p-5">
              <p className="text-dinamik-lime font-bold text-lg mb-2">{email}</p>
              <p className="text-sm text-gray-400">
                {type === "student" ? "Akun Siswa (Individu)" : "Akun Guru Pembimbing"}
              </p>
            </div>

            {/* Instructions */}
            <div className="bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg p-5 text-left">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-dinamik-lime" />
                Langkah Selanjutnya:
              </h3>
              <ol className="space-y-2 text-sm text-gray-300 list-decimal list-inside">
                <li>Buka inbox email Anda (cek juga folder spam/promosi)</li>
                <li>Klik link verifikasi dalam email</li>
                <li>Setelah terverifikasi, login ke akun Anda</li>
                <li>Lengkapi biodata sesuai juknis perlombaan</li>
              </ol>
            </div>

            {/* Resend Section */}
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Tidak menerima email?</p>

              {canResend ? (
                <Button
                  onClick={handleResend}
                  disabled={resending}
                  className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold hover:opacity-90"
                >
                  {resending ? (
                    <>
                      <RefreshCw className="mr-2 w-5 h-5 animate-spin" />
                      Mengirim ulang...
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 w-5 h-5" />
                      Kirim Ulang Email Verifikasi
                    </>
                  )}
                </Button>
              ) : (
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-2">Kirim ulang dalam {countdown} detik</p>
                  <Button disabled className="w-full opacity-50 bg-transparent" variant="outline">
                    <RefreshCw className="mr-2 w-5 h-5" />
                    Kirim Ulang Email Verifikasi
                  </Button>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dinamik-lime/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-dinamik-dark text-gray-400">atau</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="w-full border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
                >
                  Sudah Verifikasi? Login Sekarang
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>

              <Link href="/auth/register">
                <Button variant="link" className="w-full text-gray-400 hover:text-dinamik-lime">
                  Kembali ke Pendaftaran
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

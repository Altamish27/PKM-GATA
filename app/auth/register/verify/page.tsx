"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function VerifyEmailPage() {
  const [resending, setResending] = useState(false)

  const handleResend = () => {
    setResending(true)
    setTimeout(() => setResending(false), 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20 text-center">
          <CardHeader>
            <div className="w-20 h-20 bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-dinamik-lime/30">
              <Mail className="w-10 h-10 text-dinamik-lime" />
            </div>
            <CardTitle className="text-2xl text-white">Verifikasi Email Anda</CardTitle>
            <CardDescription className="text-gray-400">
              Kami telah mengirimkan link verifikasi ke email Anda
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="bg-dinamik-teal/20 border border-dinamik-lime/20 rounded-lg p-4">
              <p className="text-white font-medium mb-1">user@email.com</p>
              <p className="text-sm text-gray-400">Cek inbox atau folder spam Anda</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-400">Tidak menerima email?</p>
              <Button
                onClick={handleResend}
                disabled={resending}
                variant="outline"
                className="w-full border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
              >
                {resending ? (
                  <>
                    <RefreshCw className="mr-2 w-4 h-4 animate-spin" />
                    Mengirim ulang...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 w-4 h-4" />
                    Kirim Ulang Email
                  </>
                )}
              </Button>
            </div>

            <div className="pt-4 border-t border-dinamik-lime/20">
              <Link href="/auth/login">
                <Button variant="link" className="text-gray-400 hover:text-dinamik-lime">
                  Kembali ke Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

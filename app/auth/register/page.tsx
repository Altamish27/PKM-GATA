"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Users, Mail, Lock, ArrowRight, School, Phone } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type RegistrationType = "student" | "teacher" | null

export default function RegisterPage() {
  const router = useRouter()
  const [registrationType, setRegistrationType] = useState<RegistrationType>(null)
  const [formData, setFormData] = useState({
    // Data awal untuk registrasi
    username: "",
    teamName: "", // ADD THIS LINE
    email: "",
    password: "",
    confirmPassword: "",
    // Data tambahan siswa
    fullName: "",
    phone: "",
    school: "",
    // Data tambahan guru
    teacherName: "",
    teacherPhone: "",
    teacherSchool: "",
    nip: "",
  })

  const handleTypeSelection = (type: RegistrationType) => {
    setRegistrationType(type)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validasi password
    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak cocok!")
      return
    }

    // Simpan data registrasi (simulasi - di production pakai API)
    console.log("Register data:", {
      type: registrationType,
      ...formData,
    })

    // Redirect ke halaman verifikasi email
    router.push(`/auth/verify-email?type=${registrationType}&email=${formData.email}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="bg-dinamik-dark/90 backdrop-blur-sm border-dinamik-lime/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-dinamik-lime to-dinamik-green rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-dinamik-dark font-bold text-2xl">D</span>
            </div>
            <CardTitle className="text-2xl text-white">Pendaftaran Akun DINAMIK</CardTitle>
            <CardDescription className="text-gray-400">
              {!registrationType
                ? "Pilih tipe pendaftaran untuk memulai"
                : registrationType === "student"
                  ? "Daftar sebagai Ketua Tim (Individu/Tim)"
                  : "Daftar sebagai Guru Pembimbing"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <AnimatePresence mode="wait">
              {!registrationType ? (
                <motion.div
                  key="selection"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <p className="text-center text-gray-300 mb-6">
                    Apakah Anda mendaftar sebagai siswa individu atau guru pembimbing?
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Siswa Option */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTypeSelection("student")}
                      className="p-6 rounded-xl border-2 border-dinamik-lime/20 bg-dinamik-teal/20 hover:border-dinamik-lime/40 hover:bg-dinamik-lime/10 cursor-pointer transition-all group"
                    >
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-dinamik-lime/20 flex items-center justify-center group-hover:bg-dinamik-lime/30 transition-colors">
                          <User className="w-8 h-8 text-dinamik-lime" />
                        </div>
                        <div>
                          <h3 className="text-white font-bold text-lg mb-2">Ketua Tim</h3>
                          <p className="text-gray-400 text-sm">Daftar sebagai ketua dan buat tim</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Guru Option */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTypeSelection("teacher")}
                      className="p-6 rounded-xl border-2 border-dinamik-lime/20 bg-dinamik-teal/20 hover:border-dinamik-lime/40 hover:bg-dinamik-lime/10 cursor-pointer transition-all group"
                    >
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-dinamik-lime/20 flex items-center justify-center group-hover:bg-dinamik-lime/30 transition-colors">
                          <Users className="w-8 h-8 text-dinamik-lime" />
                        </div>
                        <div>
                          <h3 className="text-white font-bold text-lg mb-2">Guru Pembimbing</h3>
                          <p className="text-gray-400 text-sm">Daftarkan siswa sebagai tim</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <p className="text-center text-sm text-gray-400 mt-6">
                    Sudah punya akun?{" "}
                    <Link href="/auth/login" className="text-dinamik-lime hover:underline font-medium">
                      Login disini
                    </Link>
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Form Header */}
                  <div className="flex items-center justify-between mb-4">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setRegistrationType(null)}
                      className="text-gray-400 hover:text-dinamik-lime"
                    >
                      ← Kembali
                    </Button>
                    <div className="flex items-center gap-2 text-dinamik-lime">
                      {registrationType === "student" ? (
                        <>
                          <User className="w-5 h-5" />
                          <span className="font-medium">Siswa</span>
                        </>
                      ) : (
                        <>
                          <Users className="w-5 h-5" />
                          <span className="font-medium">Guru</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Username dan Password (untuk semua) */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="username" className="text-gray-300">
                        Username *
                      </Label>
                      <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <Input
                          id="username"
                          type="text"
                          placeholder="Masukkan username"
                          value={formData.username}
                          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                          className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>
                    </div>

                    {/* Team Name Field for Student */}
                    {registrationType === "student" && (
                      <div>
                        <Label htmlFor="teamName" className="text-gray-300">
                          Nama Tim *
                        </Label>
                        <div className="relative mt-1">
                          <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <Input
                            id="teamName"
                            type="text"
                            placeholder="Contoh: Tech Warriors, Code Ninjas"
                            value={formData.teamName}
                            onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                            className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                            required
                          />
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Nama tim yang akan ditampilkan dalam kompetisi</p>
                      </div>
                    )}

                    <div>
                      <Label htmlFor="email" className="text-gray-300">
                        Email *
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
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="password" className="text-gray-300">
                          Password *
                        </Label>
                        <div className="relative mt-1">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <Input
                            id="password"
                            type="password"
                            placeholder="Min. 8 karakter"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                            required
                            minLength={8}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="confirmPassword" className="text-gray-300">
                          Konfirmasi Password *
                        </Label>
                        <div className="relative mt-1">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Ulangi password"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                            required
                            minLength={8}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Diri Awal - Siswa */}
                  {registrationType === "student" && (
                    <div className="space-y-4 pt-4 border-t border-dinamik-lime/20">
                      <h3 className="text-white font-semibold">Data Diri Ketua Tim</h3>

                      <div>
                        <Label htmlFor="fullName" className="text-gray-300">
                          Nama Lengkap *
                        </Label>
                        <Input
                          id="fullName"
                          type="text"
                          placeholder="Nama lengkap sesuai KTP/KK"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone" className="text-gray-300">
                            No. WhatsApp *
                          </Label>
                          <div className="relative mt-1">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="08xxxxxxxxxx"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="school" className="text-gray-300">
                            Asal Sekolah *
                          </Label>
                          <div className="relative mt-1">
                            <School className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                            <Input
                              id="school"
                              type="text"
                              placeholder="Nama sekolah"
                              value={formData.school}
                              onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                              className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Data Diri Awal - Guru */}
                  {registrationType === "teacher" && (
                    <div className="space-y-4 pt-4 border-t border-dinamik-lime/20">
                      <h3 className="text-white font-semibold">Data Diri Awal</h3>

                      <div>
                        <Label htmlFor="teacherName" className="text-gray-300">
                          Nama Lengkap *
                        </Label>
                        <Input
                          id="teacherName"
                          type="text"
                          placeholder="Nama lengkap guru pembimbing"
                          value={formData.teacherName}
                          onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                          className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="nip" className="text-gray-300">
                            NIP *
                          </Label>
                          <Input
                            id="nip"
                            type="text"
                            placeholder="Nomor Induk Pegawai"
                            value={formData.nip}
                            onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                            className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="teacherPhone" className="text-gray-300">
                            No. WhatsApp *
                          </Label>
                          <div className="relative mt-1">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                            <Input
                              id="teacherPhone"
                              type="tel"
                              placeholder="08xxxxxxxxxx"
                              value={formData.teacherPhone}
                              onChange={(e) => setFormData({ ...formData, teacherPhone: e.target.value })}
                              className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="teacherSchool" className="text-gray-300">
                          Asal Sekolah *
                        </Label>
                        <div className="relative mt-1">
                          <School className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <Input
                            id="teacherSchool"
                            type="text"
                            placeholder="Nama sekolah tempat mengajar"
                            value={formData.teacherSchool}
                            onChange={(e) => setFormData({ ...formData, teacherSchool: e.target.value })}
                            className="pl-10 bg-dinamik-teal/30 border-dinamik-lime/20 text-white placeholder:text-gray-500"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Info */}
                  <div className="bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg p-4">
                    <p className="text-sm text-gray-300">
                      <strong className="text-dinamik-lime">Catatan:</strong> Data yang sudah diisi akan disimpan.
                      Setelah verifikasi email, Anda dapat login dan melengkapi biodata sesuai juknis perlombaan.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold hover:opacity-90 py-6"
                  >
                    Daftar Sekarang
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>

                  <p className="text-center text-sm text-gray-400">
                    Sudah punya akun?{" "}
                    <Link href="/auth/login" className="text-dinamik-lime hover:underline font-medium">
                      Login disini
                    </Link>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

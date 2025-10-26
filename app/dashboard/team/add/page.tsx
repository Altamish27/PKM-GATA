"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, UserPlus } from "lucide-react"
import Link from "next/link"

export default function AddTeamMemberPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    nisn: "",
    birthPlace: "",
    birthDate: "",
    gender: "",
    school: "",
    grade: "",
    phone: "",
    email: "",
    address: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Team Member Data:", formData)
    // In production, save to database
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dinamik-dark via-dinamik-teal to-dinamik-dark py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="mb-6 border-dinamik-lime/20 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Kembali ke Dashboard
          </Button>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card className="bg-dinamik-dark/80 backdrop-blur-sm border-dinamik-lime/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <UserPlus className="w-6 h-6 text-dinamik-lime" />
                Tambah Anggota Tim
              </CardTitle>
              <CardDescription className="text-gray-400">
                Isi biodata lengkap anggota tim sesuai juknis perlombaan
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-dinamik-lime/10 border border-dinamik-lime/20 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-300">
                    <strong className="text-dinamik-lime">Catatan:</strong> Pastikan semua data anggota tim sudah benar.
                    Data yang sudah dimasukkan akan diverifikasi oleh admin.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName" className="text-gray-300">
                      Nama Lengkap *
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      placeholder="Nama lengkap sesuai KTP/KK"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="nisn" className="text-gray-300">
                      NISN *
                    </Label>
                    <Input
                      id="nisn"
                      value={formData.nisn}
                      onChange={(e) => setFormData({ ...formData, nisn: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      placeholder="Nomor Induk Siswa Nasional"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="birthPlace" className="text-gray-300">
                      Tempat Lahir *
                    </Label>
                    <Input
                      id="birthPlace"
                      value={formData.birthPlace}
                      onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="birthDate" className="text-gray-300">
                      Tanggal Lahir *
                    </Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={formData.birthDate}
                      onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="gender" className="text-gray-300">
                      Jenis Kelamin *
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                    >
                      <SelectTrigger className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white">
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent className="bg-dinamik-dark border-dinamik-lime/20">
                        <SelectItem value="male">Laki-laki</SelectItem>
                        <SelectItem value="female">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-gray-300">
                      No. WhatsApp *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      placeholder="08xxxxxxxxxx"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-300">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      placeholder="email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="school" className="text-gray-300">
                      Nama Sekolah *
                    </Label>
                    <Input
                      id="school"
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="grade" className="text-gray-300">
                      Kelas *
                    </Label>
                    <Select
                      value={formData.grade}
                      onValueChange={(value) => setFormData({ ...formData, grade: value })}
                    >
                      <SelectTrigger className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white">
                        <SelectValue placeholder="Pilih kelas" />
                      </SelectTrigger>
                      <SelectContent className="bg-dinamik-dark border-dinamik-lime/20">
                        <SelectItem value="10">Kelas 10</SelectItem>
                        <SelectItem value="11">Kelas 11</SelectItem>
                        <SelectItem value="12">Kelas 12</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="address" className="text-gray-300">
                    Alamat Lengkap *
                  </Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="mt-1 bg-dinamik-teal/30 border-dinamik-lime/20 text-white"
                    rows={4}
                    required
                  />
                </div>

                <div className="flex gap-4">
                  <Link href="/dashboard" className="flex-1">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-dinamik-lime/20 text-white hover:bg-dinamik-lime/10 bg-transparent"
                    >
                      Batal
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark font-bold"
                  >
                    <Save className="mr-2 w-4 h-4" />
                    Simpan Anggota
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

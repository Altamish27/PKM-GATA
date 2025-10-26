"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Mail, Phone, MapPin, Lock, LogOut, Save } from "lucide-react"
import Link from "next/link"

export default function AkunPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    fullName: "Ibu Siti",
    email: "ibu.siti@email.com",
    phone: "+62 812 3456 7890",
    address: "Jakarta, Indonesia",
    childrenCount: 1,
  })

  const [formData, setFormData] = useState(profile)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    setProfile(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData(profile)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8"
        >
          <ChevronLeft size={20} />
          Kembali ke Beranda
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">Akun Saya</h1>
          <p className="text-eastern-blue-700 text-lg">Kelola informasi profil dan pengaturan akun Anda</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-12">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-6"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg"
              >
                <span className="text-4xl">👤</span>
              </motion.div>
              <div>
                <h2 className="text-3xl font-bold text-white">{profile.fullName}</h2>
                <p className="text-eastern-blue-100">Member sejak Januari 2024</p>
              </div>
            </motion.div>
          </div>

          <div className="p-8">
            {!isEditing ? (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { icon: Mail, label: "Email", value: profile.email },
                    { icon: Phone, label: "Telepon", value: profile.phone },
                    { icon: MapPin, label: "Alamat", value: profile.address },
                    { icon: Lock, label: "Anak", value: `${profile.childrenCount} Anak` },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                      className="flex gap-4 p-4 bg-gradient-to-br from-eastern-blue-50 to-eastern-blue-100 rounded-xl border border-eastern-blue-200 hover:border-eastern-blue-400 transition-all cursor-pointer"
                    >
                      <item.icon className="w-6 h-6 text-eastern-blue-600 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-sm text-eastern-blue-600 font-semibold">{item.label}</p>
                        <p className="text-eastern-blue-900 font-semibold">{item.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button
                  onClick={() => setIsEditing(true)}
                  className="w-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white py-3 mt-6 hover:shadow-lg"
                >
                  Edit Profil
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none transition-all"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Telepon</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-eastern-blue-900 mb-2">Alamat</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-eastern-blue-200 rounded-xl focus:border-eastern-blue-500 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white py-3 flex items-center justify-center gap-2 hover:shadow-lg"
                  >
                    <Save size={18} />
                    Simpan Perubahan
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="flex-1 border-eastern-blue-300 text-eastern-blue-600 py-3 bg-white hover:bg-eastern-blue-50"
                  >
                    Batal
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Security & Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Keamanan & Pengaturan</h2>
          </div>

          <div className="p-8 space-y-4">
            {[
              { icon: Lock, label: "Ubah Password", desc: "Perbarui password akun Anda", color: "blue" },
              { icon: Mail, label: "Notifikasi Email", desc: "Kelola preferensi notifikasi Anda", color: "blue" },
              { icon: LogOut, label: "Keluar", desc: "Logout dari akun Anda", color: "red" },
            ].map((item, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
                className={`w-full flex items-center justify-between p-4 hover:bg-opacity-50 rounded-xl transition-all border-2 ${
                  item.color === "red"
                    ? "border-red-200 hover:bg-red-50"
                    : "border-eastern-blue-100 hover:bg-eastern-blue-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-6 h-6 ${item.color === "red" ? "text-red-600" : "text-eastern-blue-600"}`} />
                  <div className="text-left">
                    <p className={`font-semibold ${item.color === "red" ? "text-red-900" : "text-eastern-blue-900"}`}>
                      {item.label}
                    </p>
                    <p className={`text-sm ${item.color === "red" ? "text-red-600" : "text-eastern-blue-600"}`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ChevronLeft
                  className={`w-5 h-5 rotate-180 ${item.color === "red" ? "text-red-600" : "text-eastern-blue-600"}`}
                />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

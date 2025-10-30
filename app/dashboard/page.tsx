"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'
import { ProtectedRoute } from '@/components/protected-route'
import { getChildren, createChild, updateChild, deleteChild, Child, testConnection } from '@/lib/supabase'
import { Plus, Baby, Calendar, Scale, Ruler, AlertTriangle, Edit, Trash2 } from 'lucide-react'

export default function DashboardPage() {
  const [children, setChildren] = useState<Child[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    age: '', // Usia dalam bulan
    gender: 'laki-laki' as 'laki-laki' | 'perempuan',
    weight: '',
    height: '',
    allergies: '',
    region: 'Jakarta'
  })
  
  const { user, signOut } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/login')
    } else {
      loadChildren()
    }
  }, [user, router])

  const loadChildren = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      // Test connection first
      const connectionTest = await testConnection()
      if (!connectionTest.success) {
        console.error('Database connection failed:', connectionTest.error)
        alert('Tidak dapat terhubung ke database. Periksa koneksi internet.')
        return
      }

      const { data, error } = await getChildren(user.id)
      if (error) {
        console.error('Error loading children:', error)
        alert(`Error loading data: ${error.message}`)
      } else {
        setChildren(data || [])
      }
    } catch (error) {
      console.error('Error loading children:', error)
      alert('Terjadi kesalahan saat memuat data anak.')
    } finally {
      setLoading(false)
    }
  }

  const calculateAge = (ageFromDB?: number | null) => {
    // Gunakan age dari database jika ada
    if (ageFromDB) {
      if (ageFromDB < 12) {
        return `${ageFromDB} bulan`
      } else {
        const years = Math.floor(ageFromDB / 12)
        const remainingMonths = ageFromDB % 12
        return remainingMonths > 0 ? `${years} tahun ${remainingMonths} bulan` : `${years} tahun`
      }
    }
    
    return 'Usia tidak diketahui'
  }

  const calculateBirthDate = (ageInMonths: number) => {
    const today = new Date()
    const birthDate = new Date()
    birthDate.setMonth(today.getMonth() - ageInMonths)
    return birthDate.toISOString().split('T')[0]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      alert('Anda harus login terlebih dahulu')
      return
    }

    // Validasi input
    if (!formData.name.trim()) {
      alert('Nama anak harus diisi')
      return
    }
    
    if (!formData.age || parseInt(formData.age) < 0 || parseInt(formData.age) > 60) {
      alert('Usia anak harus antara 0-60 bulan')
      return
    }

    setSubmitting(true)
    try {
      const childData = {
        profile_id: user.id,
        name: formData.name.trim(),
        gender: formData.gender,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        height: formData.height ? parseInt(formData.height) : null,
        allergies: formData.allergies ? formData.allergies.split(',').map(a => a.trim()).filter(a => a) : [],
        region: formData.region || 'Jakarta',
        age: parseInt(formData.age)
      }

      console.log('Submitting child data:', childData) // Debug log

      const { data, error } = await createChild(childData)
      
      if (error) {
        console.error('Supabase error:', error)
        alert(`Error: ${error.message || 'Tidak dapat menyimpan data. Periksa koneksi internet dan coba lagi.'}`)
      } else if (data) {
        console.log('Child created successfully:', data)
        setChildren(prev => [data, ...prev])
        setFormData({
          name: '',
          age: '',
          gender: 'laki-laki',
          weight: '',
          height: '',
          allergies: '',
          region: 'Jakarta'
        })
        setShowAddForm(false)
        alert('Data anak berhasil disimpan!')
      } else {
        alert('Data tidak dapat disimpan. Coba lagi.')
      }
    } catch (error) {
      console.error('Error creating child:', error)
      if (error instanceof Error) {
        alert(`Error: ${error.message}`)
      } else {
        alert('Terjadi kesalahan tidak terduga. Periksa koneksi internet dan coba lagi.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleDeleteChild = async (childId: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data anak ini?')) return

    try {
      const { error } = await deleteChild(childId)
      if (error) {
        console.error('Error deleting child:', error)
        alert('Terjadi kesalahan saat menghapus data')
      } else {
        setChildren(prev => prev.filter(child => child.id !== childId))
      }
    } catch (error) {
      console.error('Error deleting child:', error)
      alert('Terjadi kesalahan saat menghapus data')
    }
  }

  const handleLogout = async () => {
    await signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-eastern-blue-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600"></div>
      </div>
    )
  }

  return (
    <ProtectedRoute requireAuth={true}>
      <main className="min-h-screen bg-gradient-to-br from-eastern-blue-50 via-white to-eastern-blue-100 pt-20 pb-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-eastern-blue-900">Dashboard GATA</h1>
            <p className="text-eastern-blue-700">Selamat datang, {user?.email}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50"
          >
            Keluar
          </Button>
        </div>

        {/* Add Child Button */}
        <div className="mb-8">
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white"
          >
            <Plus className="w-5 h-5 mr-2" />
            Tambah Data Anak
          </Button>
        </div>

        {/* Add Child Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="p-6 border-2 border-eastern-blue-200">
              <h2 className="text-xl font-bold text-eastern-blue-900 mb-4">Tambah Data Anak</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Nama Anak
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      placeholder="Masukkan nama anak"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Usia (bulan)
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      placeholder="Contoh: 6"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Jenis Kelamin
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                    >
                      <option value="laki-laki">Laki-laki</option>
                      <option value="perempuan">Perempuan</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Berat Badan (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      placeholder="contoh: 8.5"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Tinggi Badan (cm)
                    </label>
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      placeholder="contoh: 75"
                    />
                  </div>

                  <div>
                    <label className="block text-eastern-blue-900 font-semibold mb-2">
                      Daerah/Wilayah
                    </label>
                    <input
                      type="text"
                      name="region"
                      value={formData.region}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      placeholder="contoh: Jakarta"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-eastern-blue-900 font-semibold mb-2">
                    Alergi (pisahkan dengan koma)
                  </label>
                  <textarea
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 h-20"
                    placeholder="contoh: susu sapi, telur, kacang"
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white"
                  >
                    {submitting ? 'Menyimpan...' : 'Simpan Data'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="border-eastern-blue-300 text-eastern-blue-700"
                  >
                    Batal
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}

        {/* Children List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {children.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Baby className="w-16 h-16 text-eastern-blue-300 mx-auto mb-4" />
              <p className="text-eastern-blue-600 text-lg">Belum ada data anak</p>
              <p className="text-eastern-blue-500">Klik tombol "Tambah Data Anak" untuk memulai</p>
            </div>
          ) : (
            children.map((child, index) => (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 border-2 border-eastern-blue-200 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-eastern-blue-100 rounded-full flex items-center justify-center mr-3">
                        <Baby className="w-6 h-6 text-eastern-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-eastern-blue-900">{child.name}</h3>
                        <p className="text-eastern-blue-600 text-sm">{calculateAge(child.age)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="p-2">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="p-2 text-red-600"
                        onClick={() => handleDeleteChild(child.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {child.age && (
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 text-eastern-blue-500 mr-2" />
                        <span className="text-eastern-blue-700">
                          Usia: {child.age} bulan
                        </span>
                      </div>
                    )}
                    
                    {child.weight && (
                      <div className="flex items-center text-sm">
                        <Scale className="w-4 h-4 text-eastern-blue-500 mr-2" />
                        <span className="text-eastern-blue-700">{child.weight} kg</span>
                      </div>
                    )}
                    
                    {child.height && (
                      <div className="flex items-center text-sm">
                        <Ruler className="w-4 h-4 text-eastern-blue-500 mr-2" />
                        <span className="text-eastern-blue-700">{child.height} cm</span>
                      </div>
                    )}
                    
                    {child.allergies && child.allergies.length > 0 && (
                      <div className="flex items-start text-sm">
                        <AlertTriangle className="w-4 h-4 text-orange-500 mr-2 mt-0.5" />
                        <div>
                          <span className="text-orange-700 font-semibold">Alergi:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {child.allergies.map((allergy, idx) => (
                              <span
                                key={idx}
                                className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full"
                              >
                                {allergy}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-eastern-blue-100">
                    <Link href={`/onboarding?childId=${child.id}`}>
                      <Button 
                        size="sm"
                        className="w-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white"
                      >
                        Lihat Menu MPASI
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </main>
    </ProtectedRoute>
  )
}
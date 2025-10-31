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
  const [editingChildId, setEditingChildId] = useState<string | null>(null)
  const [currentAllergyInput, setCurrentAllergyInput] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    age: '', // Usia dalam bulan
    gender: 'laki-laki' as 'laki-laki' | 'perempuan',
    weight: '',
    height: '',
    allergies: '',
    region: 'Jakarta'
  })
  
  const { user, loading: authLoading, signOut } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && user) {
      loadChildren()
    }
  }, [user, authLoading])

  const loadChildren = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      const { data, error } = await getChildren(user.id)
      if (error) {
        console.error('Error loading children:', error)
      } else {
        setChildren(data || [])
      }
    } catch (error) {
      console.error('Error loading children:', error)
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
        allergies: formData.allergies ? formData.allergies.split(',').map(a => a.trim()).filter(a => a.length > 0) : [],
        region: formData.region || 'Jakarta',
        age: parseInt(formData.age)
      }

      console.log('Submitting child data:', childData) // Debug log

      let result;
      if (editingChildId) {
        // Update existing child
        result = await updateChild(editingChildId, childData);
        console.log('Child updated successfully:', result.data);
      } else {
        // Create new child
        result = await createChild(childData);
        console.log('Child created successfully:', result.data);
      }
      
      const { data, error } = result;
      
      if (error) {
        console.error('Supabase error:', error)
        alert(`Error: ${error.message || 'Tidak dapat menyimpan data. Periksa koneksi internet dan coba lagi.'}`)
      } else if (data) {
        if (editingChildId) {
          // Update the existing child in the list
          setChildren(prev => prev.map(child => 
            child.id === editingChildId ? data : child
          ));
          alert('Data anak berhasil diperbarui!');
        } else {
          // Add new child to the list
          setChildren(prev => [data, ...prev]);
          alert('Data anak berhasil disimpan!');
        }
        // Reset form and editing state
        setFormData({
          name: '',
          age: '',
          gender: 'laki-laki',
          weight: '',
          height: '',
          allergies: '',
          region: 'Jakarta'
        });
        setEditingChildId(null);
        setShowAddForm(false);
      } else {
        alert('Data tidak dapat disimpan. Coba lagi.');
      }
    } catch (error) {
      console.error('Error handling child data:', error)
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

  return (
    <ProtectedRoute requireAuth={true}>
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-eastern-blue-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600"></div>
        </div>
      ) : (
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
              <h2 className="text-xl font-bold text-eastern-blue-900 mb-4">{editingChildId ? 'Edit Data Anak' : 'Tambah Data Anak'}</h2>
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
                    <select
                      name="region"
                      value={formData.region}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                    >
                      <option value="DKI Jakarta">DKI Jakarta</option>
                      <option value="Jawa Barat">Jawa Barat</option>
                      <option value="Jawa Tengah">Jawa Tengah</option>
                      <option value="Jawa Timur">Jawa Timur</option>
                      <option value="Yogyakarta">Yogyakarta</option>
                      <option value="Banten">Banten</option>
                      <option value="Bali">Bali</option>
                      <option value="Sumatera Utara">Sumatera Utara</option>
                      <option value="Sumatera Barat">Sumatera Barat</option>
                      <option value="Riau">Riau</option>
                      <option value="Kalimantan Timur">Kalimantan Timur</option>
                      <option value="Sulawesi Selatan">Sulawesi Selatan</option>
                      <option value="Aceh">Aceh</option>
                      <option value="Sumatera Selatan">Sumatera Selatan</option>
                      <option value="Bengkulu">Bengkulu</option>
                      <option value="Lampung">Lampung</option>
                      <option value="Kalimantan Barat">Kalimantan Barat</option>
                      <option value="Kalimantan Tengah">Kalimantan Tengah</option>
                      <option value="Kalimantan Selatan">Kalimantan Selatan</option>
                      <option value="Kalimantan Utara">Kalimantan Utara</option>
                      <option value="Sulawesi Utara">Sulawesi Utara</option>
                      <option value="Sulawesi Tengah">Sulawesi Tengah</option>
                      <option value="Sulawesi Tenggara">Sulawesi Tenggara</option>
                      <option value="Gorontalo">Gorontalo</option>
                      <option value="Sulawesi Barat">Sulawesi Barat</option>
                      <option value="Nusa Tenggara Barat">Nusa Tenggara Barat</option>
                      <option value="Nusa Tenggara Timur">Nusa Tenggara Timur</option>
                      <option value="Maluku">Maluku</option>
                      <option value="Maluku Utara">Maluku Utara</option>
                      <option value="Papua">Papua</option>
                      <option value="Papua Barat">Papua Barat</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-eastern-blue-900 font-semibold mb-2">
                    Alergi
                  </label>
                  
                  {/* Current input method with add button */}
                  <div className="flex flex-col sm:flex-row gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="Contoh: susu sapi"
                      className="flex-1 px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500"
                      value={currentAllergyInput}
                      onChange={(e) => setCurrentAllergyInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                          const newAllergy = e.currentTarget.value.trim();
                          setFormData(prev => ({
                            ...prev,
                            allergies: prev.allergies ? `${prev.allergies}, ${newAllergy}` : newAllergy
                          }));
                          setCurrentAllergyInput('');
                        }
                      }}
                    />
                    <Button
                      type="button"
                      onClick={() => {
                        if (currentAllergyInput.trim()) {
                          const newAllergy = currentAllergyInput.trim();
                          setFormData(prev => ({
                            ...prev,
                            allergies: prev.allergies ? `${prev.allergies}, ${newAllergy}` : newAllergy
                          }));
                          setCurrentAllergyInput('');
                        }
                      }}
                      className="bg-eastern-blue-500 hover:bg-eastern-blue-600 sm:mt-0 mt-2"
                    >
                      Tambah Alergi
                    </Button>
                  </div>
                  
                  {/* Display selected allergies */}
                  {formData.allergies && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {formData.allergies.split(',').map((allergy, idx) => {
                        const trimmedAllergy = allergy.trim();
                        if (!trimmedAllergy) return null;
                        return (
                          <div 
                            key={idx} 
                            className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full flex items-center text-sm"
                          >
                            <span>{trimmedAllergy}</span>
                            <button 
                              type="button"
                              onClick={() => {
                                setFormData(prev => ({
                                  ...prev,
                                  allergies: prev.allergies
                                    .split(',')
                                    .map(a => a.trim())
                                    .filter(a => a !== trimmedAllergy)
                                    .join(', ')
                                    .trim()
                                }));
                              }}
                              className="ml-2 text-orange-600 hover:text-orange-800"
                            >
                              ×
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  <textarea
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-eastern-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-eastern-blue-500 h-10 opacity-0 absolute -z-10"
                    placeholder="contoh: susu sapi, telur, kacang"
                  />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white"
                  >
                    {submitting ? (editingChildId ? 'Memperbarui...' : 'Menyimpan...') : (editingChildId ? 'Update Data' : 'Simpan Data')}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingChildId(null); // Clear editing state
                      // Reset form data to clear any values from editing
                      setFormData({
                        name: '',
                        age: '',
                        gender: 'laki-laki',
                        weight: '',
                        height: '',
                        allergies: '',
                        region: 'Jakarta'
                      });
                    }}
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
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="p-2"
                        onClick={() => {
                          setFormData({
                            name: child.name,
                            age: child.age?.toString() || '',
                            gender: child.gender || 'laki-laki',
                            weight: child.weight?.toString() || '',
                            height: child.height?.toString() || '',
                            allergies: child.allergies?.join(', ') || '',
                            region: child.region || 'Jakarta'
                          });
                          setEditingChildId(child.id);
                          setShowAddForm(true);
                        }}
                      >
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
                    <Link href={`/menu-plan?childId=${child.id}`}>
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
      )}
    </ProtectedRoute>
  )
}
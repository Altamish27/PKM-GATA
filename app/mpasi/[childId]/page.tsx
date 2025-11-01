"use client"

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/hooks/use-auth'
import { ProtectedRoute } from '@/components/protected-route'
import { 
  getChildById, 
  getMenuHistoryByChild, 
  deleteMenuHistory,
  toggleMenuFavorite,
  Child 
} from '@/lib/supabase'
import { 
  ChevronLeft, 
  Calendar, 
  Heart, 
  Trash2, 
  Eye, 
  Plus,
  Baby,
  TrendingUp,
  Sparkles,
  Filter,
  History
} from 'lucide-react'

interface MenuHistory {
  id: string
  child_id: string
  menu_data: any
  child_snapshot: any
  is_favorite: boolean
  notes: string | null
  created_at: string
}

export default function ChildMPASIPage() {
  const params = useParams()
  const childId = params.childId as string
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  
  const [child, setChild] = useState<Child | null>(null)
  const [menuHistory, setMenuHistory] = useState<MenuHistory[]>([])
  const [loading, setLoading] = useState(true)
  const [filterFavorite, setFilterFavorite] = useState(false)
  
  useEffect(() => {
    if (!authLoading && user) {
      loadData()
    }
  }, [user, authLoading, childId])
  
  const loadData = async () => {
    if (!user) return
    
    setLoading(true)
    try {
      // Load child data
      const { data: childData, error: childError } = await getChildById(childId)
      if (childError) {
        console.error('Error loading child:', childError)
      } else {
        setChild(childData)
      }
      
      // Load menu history
      const { data: historyData, error: historyError } = await getMenuHistoryByChild(childId)
      if (historyError) {
        console.error('Error loading menu history:', historyError)
      } else {
        setMenuHistory(historyData || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleToggleFavorite = async (menuId: string, currentStatus: boolean) => {
    try {
      const { error } = await toggleMenuFavorite(menuId, currentStatus)
      if (error) {
        console.error('Error toggling favorite:', error)
      } else {
        // Reload data
        loadData()
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }
  
  const handleDeleteMenu = async (menuId: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus menu ini?')) return
    
    try {
      const { error } = await deleteMenuHistory(menuId)
      if (error) {
        console.error('Error deleting menu:', error)
        alert('Gagal menghapus menu')
      } else {
        // Reload data
        loadData()
      }
    } catch (error) {
      console.error('Error deleting menu:', error)
      alert('Terjadi kesalahan saat menghapus menu')
    }
  }
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }
  
  const formatAge = (ageInMonths: number | null | undefined) => {
    if (!ageInMonths) return 'Usia tidak diketahui'
    
    if (ageInMonths < 12) {
      return `${ageInMonths} bulan`
    } else {
      const years = Math.floor(ageInMonths / 12)
      const remainingMonths = ageInMonths % 12
      return remainingMonths > 0 ? `${years} tahun ${remainingMonths} bulan` : `${years} tahun`
    }
  }
  
  const filteredHistory = filterFavorite 
    ? menuHistory.filter(menu => menu.is_favorite)
    : menuHistory
  
  if (loading || authLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600 mx-auto mb-4"></div>
                <p className="text-eastern-blue-600">Memuat data...</p>
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }
  
  if (!child) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center py-12">
              <Baby className="w-16 h-16 text-eastern-blue-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-eastern-blue-900 mb-2">Data Anak Tidak Ditemukan</h2>
              <p className="text-eastern-blue-600 mb-6">Anak dengan ID tersebut tidak ditemukan</p>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Kembali ke Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }
  
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Back Button */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-6 font-semibold"
          >
            <ChevronLeft size={20} />
            Kembali ke Dashboard
          </Link>
          
          {/* Child Info Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 mb-8 bg-gradient-to-r from-eastern-blue-50 to-white border-2 border-eastern-blue-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-eastern-blue-500 rounded-full flex items-center justify-center">
                    <Baby className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-eastern-blue-900 mb-1">
                      Menu MPASI untuk {child.name}
                    </h1>
                    <p className="text-eastern-blue-600">
                      {formatAge(child.age)} • {child.gender === 'laki-laki' ? 'Laki-laki' : 'Perempuan'}
                    </p>
                    {child.weight && child.height && (
                      <p className="text-eastern-blue-600 text-sm">
                        BB: {child.weight} kg • TB: {child.height} cm
                      </p>
                    )}
                  </div>
                </div>
                
                <Link href={`/menu-plan?childId=${childId}`}>
                  <Button className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Generate Menu Baru
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 bg-white border-2 border-blue-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Riwayat</p>
                    <p className="text-3xl font-bold text-blue-600">{menuHistory.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <History className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 bg-white border-2 border-pink-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Menu Favorit</p>
                    <p className="text-3xl font-bold text-pink-600">
                      {menuHistory.filter(m => m.is_favorite).length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-pink-600" />
                  </div>
                </div>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 bg-white border-2 border-purple-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Bulan Ini</p>
                    <p className="text-3xl font-bold text-purple-600">
                      {menuHistory.filter(m => {
                        const menuDate = new Date(m.created_at)
                        const now = new Date()
                        return menuDate.getMonth() === now.getMonth() && 
                               menuDate.getFullYear() === now.getFullYear()
                      }).length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Button
              onClick={() => setFilterFavorite(false)}
              variant={!filterFavorite ? 'default' : 'outline'}
              className={!filterFavorite 
                ? 'bg-eastern-blue-600 text-white' 
                : 'border-eastern-blue-300 text-eastern-blue-700'
              }
            >
              <History className="w-4 h-4 mr-2" />
              Semua Menu
            </Button>
            <Button
              onClick={() => setFilterFavorite(true)}
              variant={filterFavorite ? 'default' : 'outline'}
              className={filterFavorite 
                ? 'bg-pink-600 text-white' 
                : 'border-pink-300 text-pink-700'
              }
            >
              <Heart className="w-4 h-4 mr-2" />
              Favorit Saja
            </Button>
          </div>
          
          {/* Menu History Grid */}
          {filteredHistory.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Sparkles className="w-20 h-20 text-eastern-blue-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-eastern-blue-600 mb-4">
                {filterFavorite ? 'Belum Ada Menu Favorit' : 'Belum Ada Riwayat Menu'}
              </h3>
              <p className="text-eastern-blue-500 mb-6 max-w-md mx-auto">
                {filterFavorite 
                  ? 'Tandai menu sebagai favorit dengan klik ikon hati'
                  : 'Mulai dengan generate menu MPASI pertama untuk anak Anda'
                }
              </p>
              {!filterFavorite && (
                <Link href={`/menu-plan?childId=${childId}`}>
                  <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Generate Menu Pertama
                  </Button>
                </Link>
              )}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHistory.map((menu, index) => (
                <motion.div
                  key={menu.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 border-2 border-eastern-blue-200 hover:shadow-lg transition-all group">
                    {/* Header with Date and Favorite */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-eastern-blue-500" />
                        <span className="text-sm text-eastern-blue-600">
                          {formatDate(menu.created_at)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleToggleFavorite(menu.id, menu.is_favorite)}
                        className="transition-colors hover:scale-110 transform"
                      >
                        <Heart 
                          className={`w-5 h-5 ${
                            menu.is_favorite 
                              ? 'text-pink-600 fill-pink-600' 
                              : 'text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                    
                    {/* Menu Summary */}
                    <div className="mb-4">
                      <h3 className="font-bold text-eastern-blue-900 mb-2">Menu Harian</h3>
                      {menu.menu_data?.data && (
                        <div className="space-y-1 text-sm text-eastern-blue-700">
                          {menu.menu_data.data.breakfast && (
                            <p>🌅 {menu.menu_data.data.breakfast.menu_name}</p>
                          )}
                          {menu.menu_data.data.lunch && (
                            <p>☀️ {menu.menu_data.data.lunch.menu_name}</p>
                          )}
                          {menu.menu_data.data.dinner && (
                            <p>🌙 {menu.menu_data.data.dinner.menu_name}</p>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {/* Nutrition Summary */}
                    {menu.menu_data?.data?.daily_summary && (
                      <div className="bg-green-50 p-3 rounded-lg mb-4">
                        <p className="text-xs font-semibold text-green-900 mb-2">Nutrisi Total</p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-green-800">
                          <div>
                            <span className="font-medium">Kalori:</span> {menu.menu_data.data.daily_summary.total_energy_kcal} kkal
                          </div>
                          <div>
                            <span className="font-medium">Protein:</span> {menu.menu_data.data.daily_summary.total_protein_g}g
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Child Info at time of save */}
                    {menu.child_snapshot && (
                      <div className="bg-blue-50 p-3 rounded-lg mb-4 text-xs text-blue-800">
                        <p className="font-semibold mb-1">Data Anak Saat Dibuat:</p>
                        <p>Usia: {menu.child_snapshot.age} bulan • BB: {menu.child_snapshot.weight}kg</p>
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link href={`/menu-plan?childId=${childId}&menuId=${menu.id}`} className="flex-1">
                        <Button 
                          size="sm"
                          className="w-full bg-eastern-blue-600 hover:bg-eastern-blue-700 text-white"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Lihat Detail
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-300 text-red-600 hover:bg-red-50"
                        onClick={() => handleDeleteMenu(menu.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  )
}

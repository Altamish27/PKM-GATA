"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, Download, Trash2, Eye, Star, Calendar, Baby, Heart, AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import { 
  getMenuHistory, 
  deleteMenuHistory, 
  toggleMenuFavorite, 
  getMenuHistoryStats,
  MenuHistory 
} from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function RiwayatPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [menuHistory, setMenuHistory] = useState<MenuHistory[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, favorites: 0, thisMonth: 0 })
  const [filterFavorite, setFilterFavorite] = useState(false)

  // Load menu history
  useEffect(() => {
    const loadData = async () => {
      if (!user) return
      
      setLoading(true)
      try {
        // Load menu history
        const { data, error } = await getMenuHistory(user.id)
        
        if (error) {
          console.error("Error loading menu history:", error)
        } else {
          setMenuHistory(data || [])
        }

        // Load stats
        const statsResult = await getMenuHistoryStats(user.id)
        setStats(statsResult)
      } catch (error) {
        console.error("Error loading data:", error)
      } finally {
        setLoading(false)
      }
    }

    if (!authLoading) {
      loadData()
    }
  }, [user, authLoading])

  // Handle delete
  const handleDelete = async (menuId: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus menu ini dari riwayat?")) {
      return
    }

    const { error } = await deleteMenuHistory(menuId)
    
    if (error) {
      console.error("Error deleting menu:", error)
      alert("Gagal menghapus menu. Silakan coba lagi.")
    } else {
      // Remove from local state
      setMenuHistory(prev => prev.filter(m => m.id !== menuId))
      // Update stats
      setStats(prev => ({ ...prev, total: prev.total - 1 }))
    }
  }

  // Handle toggle favorite
  const handleToggleFavorite = async (menuId: string, currentStatus: boolean) => {
    const { error } = await toggleMenuFavorite(menuId, currentStatus)
    
    if (error) {
      console.error("Error toggling favorite:", error)
      alert("Gagal mengubah status favorit. Silakan coba lagi.")
    } else {
      // Update local state
      setMenuHistory(prev => 
        prev.map(m => m.id === menuId ? { ...m, is_favorite: !currentStatus } : m)
      )
      // Update stats
      setStats(prev => ({ 
        ...prev, 
        favorites: currentStatus ? prev.favorites - 1 : prev.favorites + 1 
      }))
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    })
  }

  // Format age
  const formatAge = (ageInMonths: number) => {
    if (ageInMonths < 12) {
      return `${ageInMonths} bulan`
    } else {
      const years = Math.floor(ageInMonths / 12)
      const remainingMonths = ageInMonths % 12
      return remainingMonths > 0 ? `${years} tahun ${remainingMonths} bulan` : `${years} tahun`
    }
  }

  // Filter data
  const filteredHistory = filterFavorite 
    ? menuHistory.filter(m => m.is_favorite) 
    : menuHistory

  // Redirect if not authenticated
  if (!authLoading && !user) {
    router.push("/login")
    return null
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-eastern-blue-600 mx-auto mb-4" />
            <p className="text-eastern-blue-600">Memuat riwayat menu...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-eastern-blue-600 hover:text-eastern-blue-700 mb-8 font-semibold"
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
          <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">Riwayat Menu MPASI</h1>
          <p className="text-eastern-blue-700 text-lg">
            Kelola dan lihat kembali semua rekomendasi menu MPASI yang telah dibuat
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-blue-700 font-medium">Total Menu</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="p-4 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-pink-700 font-medium">Menu Favorit</p>
                  <p className="text-2xl font-bold text-pink-900">{stats.favorites}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Baby className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-700 font-medium">Bulan Ini</p>
                  <p className="text-2xl font-bold text-green-900">{stats.thisMonth}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Filter */}
        <div className="mb-4 flex gap-2">
          <Button
            onClick={() => setFilterFavorite(false)}
            variant={!filterFavorite ? "default" : "outline"}
            className={!filterFavorite ? "bg-eastern-blue-600 hover:bg-eastern-blue-700" : ""}
          >
            Semua Menu
          </Button>
          <Button
            onClick={() => setFilterFavorite(true)}
            variant={filterFavorite ? "default" : "outline"}
            className={filterFavorite ? "bg-pink-600 hover:bg-pink-700" : ""}
          >
            <Heart className="w-4 h-4 mr-2" />
            Favorit
          </Button>
        </div>

        {/* Empty State */}
        {filteredHistory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 p-12 text-center"
          >
            <AlertCircle className="w-16 h-16 text-eastern-blue-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-eastern-blue-900 mb-2">
              {filterFavorite ? "Belum Ada Menu Favorit" : "Belum Ada Riwayat Menu"}
            </h3>
            <p className="text-eastern-blue-700 mb-6">
              {filterFavorite 
                ? "Tandai menu sebagai favorit untuk melihatnya di sini"
                : "Mulai generate menu MPASI untuk anak Anda"}
            </p>
            {!filterFavorite && (
              <Link href="/menu-plan">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white hover:from-eastern-blue-600 hover:to-eastern-blue-700">
                  Generate Menu Sekarang
                </Button>
              </Link>
            )}
          </motion.div>
        ) : (
          /* History Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredHistory.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Baby className="w-5 h-5 text-white" />
                          <h3 className="text-xl font-bold text-white">
                            {item.child_snapshot.name}
                          </h3>
                        </div>
                        <p className="text-eastern-blue-100 text-sm">
                          {formatAge(item.child_snapshot.age)} • {item.child_snapshot.weight} kg • {item.child_snapshot.height} cm
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleToggleFavorite(item.id, item.is_favorite)}
                        className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
                      >
                        <Heart 
                          className={`w-5 h-5 ${item.is_favorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
                        />
                      </motion.button>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div>
                        <p className="text-gray-600 text-xs mb-1">Dibuat pada</p>
                        <p className="font-semibold text-eastern-blue-900 flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(item.generated_at)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-xs mb-1">Menu untuk</p>
                        <p className="font-semibold text-eastern-blue-900">
                          {formatDate(item.date_for)}
                        </p>
                      </div>
                    </div>

                    {/* Allergies */}
                    {item.child_snapshot.allergies && item.child_snapshot.allergies.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-medium text-gray-600 mb-2">Alergi:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.child_snapshot.allergies.map((allergy, idx) => (
                            <span
                              key={idx}
                              className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full"
                            >
                              {allergy}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Region */}
                    <div className="mb-4">
                      <p className="text-xs text-gray-600">
                        Daerah: <span className="font-semibold text-gray-900">{item.child_snapshot.region}</span>
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link href={`/menu-plan?menuId=${item.id}`} className="flex-1">
                        <Button 
                          variant="outline" 
                          className="w-full border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50"
                        >
                          <Eye size={16} className="mr-2" />
                          Lihat Menu
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        className="border-red-300 text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>

                    {/* Notes */}
                    {item.notes && (
                      <div className="mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                        <p className="text-xs text-yellow-800">
                          <span className="font-semibold">Catatan:</span> {item.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-eastern-blue-600 text-sm">
            💡 Tip: Tandai menu favorit dengan tombol ❤️ untuk akses cepat
          </p>
        </motion.div>
      </div>
    </div>
  )
}

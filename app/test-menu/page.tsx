"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { sampleMenuRecommendation } from "@/lib/sample-menu-data"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

// Safe localStorage access
const safeLocalStorage = {
  getItem: (key: string) => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(key)
    }
    return null
  },
  setItem: (key: string, value: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, value)
    }
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key)
    }
  }
}

export default function TestMenuPage() {
  const router = useRouter()

  const loadSampleData = () => {
    // Save sample data to localStorage
    safeLocalStorage.setItem('currentMenuPlan', JSON.stringify(sampleMenuRecommendation))
    safeLocalStorage.setItem('currentChildData', JSON.stringify({
      childName: "Si Kecil",
      childAge: "6",
      childWeight: "7.5",
      childHeight: "65",
      childGender: "laki-laki"
    }))
    
    // Redirect to planner
    router.push("/planner")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl p-12 border border-eastern-blue-100 text-center">
          <h1 className="text-4xl font-bold text-eastern-blue-900 mb-6">
            🧪 Test Menu Rekomendasi
          </h1>
          <p className="text-eastern-blue-700 mb-8 text-lg">
            Klik tombol di bawah untuk memuat data menu sample dan melihat tampilan rekomendasi menu MPASI dengan format API baru.
          </p>
          
          <div className="space-y-4">
            <Button
              onClick={loadSampleData}
              className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white px-8 py-6 text-lg hover:from-eastern-blue-600 hover:to-eastern-blue-700"
            >
              📋 Muat Data Sample & Lihat Menu
            </Button>
            
            <div className="mt-8 p-6 bg-gray-50 rounded-xl text-left">
              <h3 className="font-bold text-gray-900 mb-3">Data Sample Mencakup:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Sarapan: Bubur Ayam Wortel Minyak Kelapa
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Snack Pagi: Puree Pisang Ambon ASI
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Makan Siang: Bubur Hati Ayam Labu Kuning Minyak Zaitun
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Snack Sore: Puree Alpukat
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Makan Malam: Bubur Ikan Salmon Brokoli
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Ringkasan nutrisi lengkap
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Instruksi memasak detail
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

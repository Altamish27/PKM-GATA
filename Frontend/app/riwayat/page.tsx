"use client"

import { motion } from "framer-motion"
import { ChevronLeft, Download, Trash2, Eye } from "lucide-react"
import Link from "next/link"

export default function RiwayatPage() {
  const history = [
    {
      id: 1,
      childName: "Azka",
      childAge: "6 bulan",
      createdAt: "2024-01-15",
      status: "Aktif",
      menus: 14,
    },
    {
      id: 2,
      childName: "Azka",
      childAge: "5 bulan",
      createdAt: "2024-01-08",
      status: "Archived",
      menus: 7,
    },
    {
      id: 3,
      childName: "Azka",
      childAge: "4 bulan",
      createdAt: "2023-12-25",
      status: "Archived",
      menus: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-eastern-blue-50 to-eastern-blue-100 pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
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
          <h1 className="text-4xl md:text-5xl font-bold text-eastern-blue-900 mb-4">Riwayat Rekomendasi</h1>
          <p className="text-eastern-blue-700 text-lg">
            Kelola dan lihat kembali semua rekomendasi menu MPASI yang telah dibuat
          </p>
        </motion.div>

        {/* History Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-eastern-blue-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600">
                  <th className="px-6 py-4 text-left text-white font-bold">Nama Anak</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Usia</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Dibuat</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Menu</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Status</th>
                  <th className="px-6 py-4 text-center text-white font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ backgroundColor: "#f0f9ff" }}
                    className="border-b border-eastern-blue-100 transition-all"
                  >
                    <td className="px-6 py-4 font-semibold text-eastern-blue-900">{item.childName}</td>
                    <td className="px-6 py-4 text-eastern-blue-700">{item.childAge}</td>
                    <td className="px-6 py-4 text-eastern-blue-700">
                      {new Date(item.createdAt).toLocaleDateString("id-ID")}
                    </td>
                    <td className="px-6 py-4 text-eastern-blue-700">{item.menus} hari</td>
                    <td className="px-6 py-4">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className={`px-4 py-2 rounded-full text-sm font-semibold inline-block ${
                          item.status === "Aktif" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.status}
                      </motion.span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <Link href="/menu-plan">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 hover:bg-eastern-blue-100 rounded-lg transition-colors"
                          >
                            <Eye size={18} className="text-eastern-blue-600" />
                          </motion.button>
                        </Link>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-eastern-blue-100 rounded-lg transition-colors"
                        >
                          <Download size={18} className="text-eastern-blue-600" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} className="text-red-600" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Empty State Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-eastern-blue-600">
            Anda dapat melihat dan mengelola semua rekomendasi menu yang telah dibuat di sini.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

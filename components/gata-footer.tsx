"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function GataFooter() {
  return (
    <footer className="bg-gradient-to-b from-eastern-blue-50 to-eastern-blue-100 border-t-2 border-eastern-blue-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
                <Image
                  src="/logo/logo.png"
                  alt="GATA Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <span className="font-bold text-eastern-blue-900 text-lg">GATA</span>
            </div>
            <p className="text-eastern-blue-700 text-sm">
              Panduan MPASI Cerdas untuk anak Indonesia yang sehat dan terbebas dari stunting.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-eastern-blue-900 mb-4">Menu</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/menu-plan" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Rekomendasi Menu
                </Link>
              </li>
              <li>
                <Link href="/edukasi" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Edukasi
                </Link>
              </li>
              <li>
                <Link href="/akun" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Akun Saya
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-eastern-blue-900 mb-4">Sumber Daya</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/edukasi" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Tentang Stunting
                </Link>
              </li>
              <li>
                <a href="#" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Panduan Penggunaan
                </a>
              </li>
              <li>
                <a href="#" className="text-eastern-blue-700 hover:text-eastern-blue-900">
                  Kontak Kami
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-eastern-blue-900 mb-4">Kontak</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-eastern-blue-700">
                <Mail size={16} />
                <a href="mailto:info@gata.com">info@gata.com</a>
              </li>
              <li className="flex items-center gap-2 text-eastern-blue-700">
                <Phone size={16} />
                <a href="tel:+62123456789">+62 123 456 789</a>
              </li>
              <li className="flex items-center gap-2 text-eastern-blue-700">
                <MapPin size={16} />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-eastern-blue-200 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-eastern-blue-700 text-sm mb-4 md:mb-0">© 2025 GATA. Semua hak dilindungi.</p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-eastern-blue-500 text-white flex items-center justify-center hover:bg-eastern-blue-600 transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-eastern-blue-500 text-white flex items-center justify-center hover:bg-eastern-blue-600 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-eastern-blue-500 text-white flex items-center justify-center hover:bg-eastern-blue-600 transition-colors"
            >
              <Twitter size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

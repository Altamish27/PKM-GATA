"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Heart } from "lucide-react"

export function GataFooter() {
  return (
    <footer className="bg-gradient-to-br from-eastern-blue-600 via-eastern-blue-500 to-eastern-blue-700 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-xl">
                <Image
                  src="/logo/logo.png"
                  alt="GATA Logo"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="text-white text-2xl font-bold">GATA</span>
            </div>
            <p className="text-eastern-blue-100 text-sm leading-relaxed mb-4">
              Panduan MPASI Cerdas untuk anak Indonesia yang sehat dan terbebas dari stunting.
            </p>
            <div className="flex items-center gap-2 text-eastern-blue-100 text-sm">
              <Heart size={16} className="text-red-300" />
              <span>Dibuat dengan cinta untuk anak Indonesia</span>
            </div>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-white text-lg mb-6 font-bold">Menu</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/menu-plan" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Rekomendasi Menu
                </Link>
              </li>
              <li>
                <Link href="/edukasi" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Edukasi
                </Link>
              </li>
              <li>
                <Link href="/akun" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Akun Saya
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white text-lg mb-6 font-bold">Sumber Daya</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/edukasi" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Tentang Stunting
                </Link>
              </li>
              <li>
                <Link href="#" className="text-eastern-blue-100 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Panduan Penggunaan
                </Link>
              </li>
              <li>
                <Link href="#" className="text-eastern-blue-100 hover:text-white transition-colors">
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white text-lg mb-6 font-bold">Ikuti Kami</h3>
            <p className="text-eastern-blue-100 text-sm mb-4">
              Dapatkan tips dan informasi terbaru tentang gizi anak
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-pink-500 transition-all border border-white/20"
              >
                <Instagram size={20} />
              </a>
    
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-eastern-blue-100 text-sm">
              © 2025 GATA. Semua hak dilindungi.
            </p>
            
            <div className="text-eastern-blue-100 text-sm">
              Bersama cegah stunting untuk Indonesia sehat
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

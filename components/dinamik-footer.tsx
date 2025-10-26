"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"

export default function DinamikFooter() {
  return (
    <footer className="bg-dinamik-dark text-white border-t border-dinamik-lime/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-dinamik-lime to-dinamik-green flex items-center justify-center">
                <span className="text-dinamik-dark font-bold text-xl">D</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-dinamik-lime to-dinamik-green bg-clip-text text-transparent">
                  DINAMIK
                </h3>
                <p className="text-sm text-gray-400">Academic Competition 2025</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Kompetisi akademik tingkat nasional yang diselenggarakan oleh Program Studi Ilmu Komputer Universitas
              Pendidikan Indonesia.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dinamik-green/30 flex items-center justify-center hover:bg-dinamik-lime/20 transition-colors border border-dinamik-lime/20"
              >
                <Instagram size={18} className="text-dinamik-lime" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dinamik-green/30 flex items-center justify-center hover:bg-dinamik-lime/20 transition-colors border border-dinamik-lime/20"
              >
                <Twitter size={18} className="text-dinamik-lime" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dinamik-green/30 flex items-center justify-center hover:bg-dinamik-lime/20 transition-colors border border-dinamik-lime/20"
              >
                <Facebook size={18} className="text-dinamik-lime" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-dinamik-green/30 flex items-center justify-center hover:bg-dinamik-lime/20 transition-colors border border-dinamik-lime/20"
              >
                <Youtube size={18} className="text-dinamik-lime" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-dinamik-lime font-semibold mb-4">Menu</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#about" className="text-gray-300 hover:text-dinamik-lime transition-colors">
                  Tentang DINAMIK
                </Link>
              </li>
              <li>
                <Link href="/#competitions" className="text-gray-300 hover:text-dinamik-lime transition-colors">
                  Kategori Lomba
                </Link>
              </li>
              <li>
                <Link href="/#timeline" className="text-gray-300 hover:text-dinamik-lime transition-colors">
                  Timeline
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-gray-300 hover:text-dinamik-lime transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-dinamik-lime font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-dinamik-lime mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Program Studi Ilmu Komputer, FPMIPA UPI, Jl. Dr. Setiabudi No.229, Bandung
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-dinamik-lime flex-shrink-0" />
                <span className="text-gray-300 text-sm">dinamik@upi.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-dinamik-lime flex-shrink-0" />
                <span className="text-gray-300 text-sm">+62 812 3456 7890</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dinamik-lime/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} DINAMIK - Program Studi Ilmu Komputer UPI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-gray-400 hover:text-dinamik-lime transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-dinamik-lime transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

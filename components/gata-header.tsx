"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

export function GataHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, signOut } = useAuth()

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Edukasi", href: "/edukasi" },
    { name: "Rekomendasi Menu", href: "/menu-plan" },
    { name: "Chatbot", href: "/chatbot" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-eastern-blue-100">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
            <Image
              src="/logo/logo.png"
              alt="GATA Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
          </div>
          <span className="font-bold text-eastern-blue-900 text-lg hidden sm:block">GATA</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-eastern-blue-700 hover:text-eastern-blue-900 font-medium transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          {/* Auth Buttons */}
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline" className="border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50">
                  Dashboard
                </Button>
              </Link>
              <Button 
                onClick={signOut}
                variant="outline" 
                className="border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50"
              >
                Keluar
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="outline" className="border-eastern-blue-300 text-eastern-blue-700 hover:bg-eastern-blue-50">
                  Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 hover:opacity-90 text-white">
                  Daftar
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-eastern-blue-900">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-white border-b border-eastern-blue-100"
        >
          <div className="container mx-auto px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-eastern-blue-700 hover:text-eastern-blue-900 font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Auth Buttons */}
            <div className="pt-3 border-t border-eastern-blue-100 space-y-2">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full border-eastern-blue-300 text-eastern-blue-700">
                      Dashboard
                    </Button>
                  </Link>
                  <Button 
                    onClick={() => { signOut(); setIsOpen(false); }}
                    variant="outline" 
                    className="w-full border-eastern-blue-300 text-eastern-blue-700"
                  >
                    Keluar
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full border-eastern-blue-300 text-eastern-blue-700">
                      Masuk
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 text-white">
                      Daftar
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </header>
  )
}

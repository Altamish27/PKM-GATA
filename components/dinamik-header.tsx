"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function DinamikHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-dinamik-dark/95 backdrop-blur-md shadow-lg shadow-dinamik-lime/5" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-lg border-2 border-dinamik-lime transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <div className="absolute inset-0 bg-gradient-to-br from-dinamik-lime to-dinamik-green opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-dinamik-lime font-bold text-xl">D</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-2xl bg-gradient-to-r from-dinamik-lime to-dinamik-green bg-clip-text text-transparent leading-tight">
                DINAMIK
              </span>
              <span className="text-xs text-dinamik-lime/70">Academic Competition 2025</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            <NavLinks />
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/auth/login">
              <Button
                variant="outline"
                className="border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent font-semibold"
              >
                Login
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button className="bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-dinamik-lime/30 transition-all duration-300 hover:scale-105">
                Daftar Sekarang
              </Button>
            </Link>
          </div>

          <button className="lg:hidden text-dinamik-lime" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-dinamik-dark border-t border-dinamik-lime/20 shadow-lg overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-4">
                <NavLinks mobile onClick={() => setIsOpen(false)} />

                <div className="pt-4 border-t border-dinamik-lime/20 space-y-3">
                  <Link href="/auth/login" className="block w-full" onClick={() => setIsOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full border-dinamik-lime/30 text-dinamik-lime hover:bg-dinamik-lime/10 bg-transparent font-semibold"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href="/auth/register" className="block w-full" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-dinamik-lime to-dinamik-green text-dinamik-dark px-6 py-3 rounded-full font-bold text-center hover:shadow-lg transition-all">
                      Daftar Sekarang
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavLinks({ mobile, onClick }: { mobile?: boolean; onClick?: () => void }) {
  const links = [
    { href: "/", label: "Beranda" },
    { href: "/#about", label: "Tentang" },
    { href: "/#competitions", label: "Lomba" },
    { href: "/#timeline", label: "Timeline" },
    { href: "/#prizes", label: "Hadiah" },
    { href: "/#faq", label: "FAQ" },
  ]

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "relative px-4 py-2 rounded-full transition-all duration-300 group text-white hover:bg-dinamik-lime/10",
            mobile && "block",
          )}
          onClick={onClick}
        >
          {link.label}
          {!mobile && (
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-dinamik-lime w-0 group-hover:w-3/4 transition-all duration-300" />
          )}
        </Link>
      ))}
    </>
  )
}

"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, Sparkles, Zap } from "lucide-react"

export function ModernCountdown() {
  const targetDate = new Date("2025-03-01T00:00:00").getTime()
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate - now

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  return (
    <section className="py-32 bg-gradient-to-b from-dinamik-dark via-dinamik-teal/20 to-dinamik-dark relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        {/* Floating Orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(227, 239, 38, 0.1) 0%, transparent 70%)`,
              left: `${20 + i * 30}%`,
              top: `${20 + i * 20}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-dinamik-lime to-dinamik-green flex items-center justify-center shadow-lg shadow-dinamik-lime/50">
              <Zap className="w-8 h-8 text-dinamik-dark" />
            </div>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-dinamik-lime to-white bg-clip-text text-transparent">
              Pendaftaran Segera
            </span>
            <br />
            <span className="text-dinamik-lime">Dibuka!</span>
          </h2>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Hitung mundur dimulai! Bersiaplah untuk menunjukkan kemampuan terbaikmu dalam kompetisi akademik terbesar
            tahun ini
          </p>
        </motion.div>

        {/* Main Countdown Display */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12">
            <CountdownCard value={timeLeft.days} label="Hari" icon={Calendar} />
            <CountdownCard value={timeLeft.hours} label="Jam" icon={Clock} />
            <CountdownCard value={timeLeft.minutes} label="Menit" icon={Sparkles} />
            <CountdownCard value={timeLeft.seconds} label="Detik" icon={Zap} />
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-r from-dinamik-teal/30 to-dinamik-green/30 backdrop-blur-sm rounded-full h-6 overflow-hidden border border-dinamik-lime/20">
              <motion.div
                className="h-full bg-gradient-to-r from-dinamik-lime via-dinamik-green to-dinamik-lime relative"
                initial={{ width: "0%" }}
                whileInView={{ width: "75%" }}
                transition={{ duration: 2, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{
                    x: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
              </motion.div>
            </div>
            <div className="flex justify-between mt-3 text-sm">
              <span className="text-gray-400">Registrasi Dibuka</span>
              <span className="text-dinamik-lime font-bold">1 Maret 2025</span>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="inline-flex flex-col items-center gap-4 p-8 bg-gradient-to-br from-dinamik-green/20 to-dinamik-teal/20 backdrop-blur-sm border border-dinamik-lime/30 rounded-3xl">
              <p className="text-gray-300 text-lg">Jangan sampai kehabisan slot!</p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-dinamik-lime to-dinamik-green border-2 border-dinamik-dark flex items-center justify-center text-dinamik-dark font-bold text-sm"
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-white font-bold">500+ Peserta</p>
                  <p className="text-gray-400 text-sm">Tahun lalu</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

interface CountdownCardProps {
  value: number
  label: string
  icon: any
}

function CountdownCard({ value, label, icon: Icon }: CountdownCardProps) {
  const [prevValue, setPrevValue] = useState(value)

  useEffect(() => {
    setPrevValue(value)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="relative group"
      style={{ perspective: "1000px" }}
    >
      <div className="relative" style={{ transformStyle: "preserve-3d" }}>
        {/* Card Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />

        {/* Main Card */}
        <div className="relative bg-gradient-to-br from-dinamik-dark/95 to-dinamik-teal/95 backdrop-blur-xl border-2 border-dinamik-lime/30 rounded-3xl p-6 md:p-8 overflow-hidden">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-grid-pattern"></div>
          </div>

          {/* Glowing Orb */}
          <motion.div
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-dinamik-lime/20 to-dinamik-green/20 opacity-20 blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />

          {/* Icon */}
          <motion.div
            className="relative z-10 mb-4"
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          >
            <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-dinamik-lime to-dinamik-green shadow-lg group-hover:shadow-2xl transition-shadow">
              <Icon className="w-6 h-6 text-dinamik-dark" />
            </div>
          </motion.div>

          {/* Number Display */}
          <div className="relative z-10 mb-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={value}
                initial={{ y: 20, opacity: 0, rotateX: -90 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -20, opacity: 0, rotateX: 90 }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-7xl font-bold"
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="bg-gradient-to-br from-dinamik-lime to-dinamik-green bg-clip-text text-transparent">
                  {String(value).padStart(2, "0")}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Label */}
          <div className="relative z-10">
            <p className="text-gray-300 font-semibold text-sm md:text-base uppercase tracking-wider">{label}</p>
          </div>

          {/* Decorative Lines */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-dinamik-lime to-transparent opacity-50" />
        </div>
      </div>
    </motion.div>
  )
}

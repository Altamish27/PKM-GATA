"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Heart, Star, Zap } from 'lucide-react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  message?: string
  showMessage?: boolean
}

export function LoadingSpinner({ 
  size = 'md', 
  message = 'Memuat...', 
  showMessage = true 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <motion.div
        className={`${sizeClasses[size]} border-4 border-eastern-blue-200 border-t-eastern-blue-600 rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      {showMessage && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-eastern-blue-600 font-medium"
        >
          {message}
        </motion.p>
      )}
    </div>
  )
}

interface MenuGenerationLoadingProps {
  isVisible: boolean
  progress: number
  message: string
  isSuccess?: boolean
}

const nutritionTips = [
  "💡 MPASI sebaiknya diberikan saat bayi berusia 6 bulan",
  "🥄 Mulai dengan 2-3 sendok makan, tingkatkan secara bertahap",
  "🌈 Variasi warna makanan = variasi nutrisi untuk si kecil",
  "🍎 Berikan makanan baru satu per satu dengan jeda 3-5 hari",
  "🥛 ASI tetap diberikan sampai usia 2 tahun",
  "🚫 Hindari gula dan garam pada MPASI bayi di bawah 1 tahun",
  "👶 Perhatikan tanda kenyang bayi, jangan memaksa makan",
  "🥕 Tekstur makanan disesuaikan dengan usia bayi",
  "✨ Kebersihan alat masak sangat penting untuk kesehatan bayi",
  "💪 Protein hewani penting untuk pertumbuhan optimal bayi"
]

export function MenuGenerationLoading({ 
  isVisible, 
  progress, 
  message,
  isSuccess = false
}: MenuGenerationLoadingProps) {
  const [currentTip, setCurrentTip] = useState(0)
  const [foodIcons] = useState(['🥕', '🥬', '🍎', '🥛', '🍗', '🐟', '🥔', '🍠'])

  useEffect(() => {
    if (!isVisible) return
    
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % nutritionTips.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gradient-to-br from-black/60 to-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-8 md:p-10 max-w-lg w-full mx-4 text-center shadow-2xl relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-32 h-32 bg-eastern-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-green-500 rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>

            {/* Sparkle effects */}
            <div className="absolute top-4 right-4">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Sparkles className="w-6 h-6 text-yellow-400" />
              </motion.div>
            </div>

            <div className="absolute top-4 left-4">
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, -180, -360]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <Star className="w-5 h-5 text-pink-400" />
              </motion.div>
            </div>

            {/* Main cooking animation or success animation */}
            <div className="relative mb-6">
              {isSuccess ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  }}
                  className="text-7xl mb-2"
                >
                  ✅
                </motion.div>
              ) : (
                <>
                  <motion.div
                    animate={{ 
                      rotate: [0, -8, 8, -8, 0],
                      y: [0, -8, 0, -8, 0]
                    }}
                    transition={{ 
                      duration: 2.5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-7xl mb-2"
                  >
                    🍲
                  </motion.div>

                  {/* Steam effect */}
                  <motion.div
                    animate={{ 
                      y: [0, -20, -40],
                      opacity: [0.8, 0.5, 0],
                      scale: [0.8, 1, 1.2]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                    className="text-3xl absolute top-0 left-1/2 -translate-x-1/2"
                  >
                    💨
                  </motion.div>
                </>
              )}
            </div>

            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <h3 className="text-3xl font-bold bg-gradient-to-r from-eastern-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                Sedang Menyiapkan Menu MPASI
              </h3>
            </motion.div>

            <p className="text-eastern-blue-600 mb-6 text-sm">
              Menu spesial untuk {' '}
              <motion.span 
                className="font-bold text-pink-600"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Si Kecil
              </motion.span>
            </p>

            {/* Enhanced Progress bar */}
            <div className="relative w-full bg-gradient-to-r from-eastern-blue-100 to-green-100 rounded-full h-4 mb-3 overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-eastern-blue-500 via-green-500 to-eastern-blue-600 rounded-full relative"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              
              {/* Progress percentage */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-lg"
                animate={{ scale: progress === 100 ? [1, 1.2, 1] : 1 }}
              >
                {progress}%
              </motion.div>
            </div>

            {/* Status message */}
            <motion.div
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <p className="text-eastern-blue-700 font-semibold flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                {message}
              </p>
            </motion.div>

            {/* Floating food icons */}
            <div className="flex justify-center space-x-3 mb-6">
              {foodIcons.slice(0, 6).map((icon, index) => (
                <motion.div
                  key={index}
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2 + index * 0.2,
                    delay: index * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-3xl"
                >
                  {icon}
                </motion.div>
              ))}
            </div>

            {/* Rotating nutrition tips */}
            <motion.div 
              className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-2xl p-4 min-h-[80px] flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTip}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-amber-800 text-sm font-medium flex items-center gap-2"
                >
                  <Heart className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span>{nutritionTips[currentTip]}</span>
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Animated dots */}
            <div className="mt-6 flex justify-center items-center gap-2">
              <span className="text-eastern-blue-600 font-medium">Mohon tunggu</span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1] }}
              >
                .
              </motion.span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1], delay: 0.2 }}
              >
                .
              </motion.span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.5, 1], delay: 0.4 }}
              >
                .
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
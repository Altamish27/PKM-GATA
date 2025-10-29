"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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
}

export function MenuGenerationLoading({ 
  isVisible, 
  progress, 
  message 
}: MenuGenerationLoadingProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl p-8 max-w-md mx-4 text-center shadow-2xl"
          >
            {/* Animated cooking pot */}
            <motion.div
              animate={{ 
                rotate: [0, -5, 5, -5, 0],
                y: [0, -5, 0, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-6xl mb-6"
            >
              🍲
            </motion.div>

            <h3 className="text-2xl font-bold text-eastern-blue-900 mb-4">
              Menyiapkan Menu MPASI
            </h3>

            {/* Progress bar */}
            <div className="w-full bg-eastern-blue-100 rounded-full h-3 mb-4">
              <motion.div
                className="bg-gradient-to-r from-eastern-blue-500 to-eastern-blue-600 h-3 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <p className="text-eastern-blue-700 mb-6">{message}</p>

            {/* Floating food icons */}
            <div className="flex justify-center space-x-4">
              {['🥕', '🥬', '🍎', '🥛'].map((icon, index) => (
                <motion.div
                  key={index}
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 1.5,
                    delay: index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-2xl"
                >
                  {icon}
                </motion.div>
              ))}
            </div>

            <div className="mt-6 text-sm text-eastern-blue-600">
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Harap tunggu sebentar...
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
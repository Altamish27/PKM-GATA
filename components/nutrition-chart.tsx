"use client"

import { motion } from "framer-motion"
import { Flame, Beef, Wheat, Droplet } from "lucide-react"

interface NutritionChartProps {
  energy: number
  protein: number
  carbs: number
  fat: number
  targetEnergy?: number
  targetProtein?: number
  className?: string
}

export function NutritionChart({ 
  energy, 
  protein, 
  carbs, 
  fat,
  targetEnergy = 200,
  targetProtein = 10,
  className = ""
}: NutritionChartProps) {
  const energyPercentage = Math.min((energy / targetEnergy) * 100, 100)
  const proteinPercentage = Math.min((protein / targetProtein) * 100, 100)

  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${className}`}>
      {/* Energy */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border-2 border-orange-200 overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-orange-700 uppercase tracking-wider">Energi</p>
          </div>
          <p className="text-3xl font-bold text-orange-900 mb-1">{energy.toFixed(0)}</p>
          <p className="text-sm text-orange-600">kcal / {targetEnergy} kcal</p>
          
          {/* Progress bar */}
          <div className="mt-3 bg-orange-200 h-2 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${energyPercentage}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full"
            />
          </div>
          <p className="text-xs text-orange-600 mt-1 text-right">{energyPercentage.toFixed(0)}%</p>
        </div>
        
        {/* Background decoration */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-orange-300/20 rounded-full blur-2xl" />
      </motion.div>

      {/* Protein */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-2xl border-2 border-red-200 overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-red-500 p-2 rounded-lg">
              <Beef className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-red-700 uppercase tracking-wider">Protein</p>
          </div>
          <p className="text-3xl font-bold text-red-900 mb-1">{protein.toFixed(1)}</p>
          <p className="text-sm text-red-600">g / {targetProtein}g</p>
          
          {/* Progress bar */}
          <div className="mt-3 bg-red-200 h-2 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${proteinPercentage}%` }}
              transition={{ duration: 1, delay: 0.6 }}
              className="bg-gradient-to-r from-red-500 to-pink-500 h-full rounded-full"
            />
          </div>
          <p className="text-xs text-red-600 mt-1 text-right">{proteinPercentage.toFixed(0)}%</p>
        </div>
        
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-red-300/20 rounded-full blur-2xl" />
      </motion.div>

      {/* Carbohydrates */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="relative bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-2xl border-2 border-yellow-200 overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-yellow-600 p-2 rounded-lg">
              <Wheat className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-yellow-800 uppercase tracking-wider">Karbo</p>
          </div>
          <p className="text-3xl font-bold text-yellow-900 mb-1">{carbs.toFixed(1)}</p>
          <p className="text-sm text-yellow-700">gram</p>
          
          {/* Visual indicator */}
          <div className="mt-3 flex gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: i < Math.min(carbs / 5, 10) ? 1 : 0.3 }}
                transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                className="flex-1 bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t-full"
                style={{ height: '20px', transformOrigin: 'bottom' }}
              />
            ))}
          </div>
        </div>
        
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-yellow-300/20 rounded-full blur-2xl" />
      </motion.div>

      {/* Fat */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200 overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Droplet className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-blue-700 uppercase tracking-wider">Lemak</p>
          </div>
          <p className="text-3xl font-bold text-blue-900 mb-1">{fat.toFixed(1)}</p>
          <p className="text-sm text-blue-600">gram</p>
          
          {/* Circular progress */}
          <div className="mt-3 flex justify-center">
            <div className="relative w-12 h-12">
              <svg className="transform -rotate-90 w-12 h-12">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-blue-200"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 20}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 20 * (1 - Math.min(fat / 20, 1)) }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="text-blue-600"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-300/20 rounded-full blur-2xl" />
      </motion.div>
    </div>
  )
}

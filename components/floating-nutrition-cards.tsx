"use client"

import { motion } from "framer-motion"
import { Apple, Leaf, Droplet } from "lucide-react"

export function FloatingNutritionCards() {
  const cards = [
    { icon: Apple, label: "Protein", color: "from-yellow-200 to-yellow-300" },
    { icon: Leaf, label: "Vitamin", color: "from-green-200 to-green-300" },
    { icon: Droplet, label: "Mineral", color: "from-blue-200 to-blue-300" },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          className={`absolute w-24 h-24 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}
          style={{
            left: `${15 + i * 30}%`,
            top: `${20 + (i % 2) * 40}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 5, 0],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <card.icon className="w-10 h-10 text-white" />
        </motion.div>
      ))}
    </div>
  )
}

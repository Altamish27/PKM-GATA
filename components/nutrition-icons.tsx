"use client"

import { motion } from "framer-motion"

export function NutritionIcons() {
  const icons = ["🥕", "🍎", "🥦", "🍌", "🥔", "🍚", "🥛", "🍚"]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          style={{
            left: `${5 + (i % 4) * 20}%`,
            top: `${10 + Math.floor(i / 4) * 40}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [-5, 5, -5],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + i * 0.3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {icon}
        </motion.div>
      ))}
    </div>
  )
}

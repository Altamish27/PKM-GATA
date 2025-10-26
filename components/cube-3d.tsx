"use client"

import { motion } from "framer-motion"

export function FloatingCubes() {
  const cubes = Array.from({ length: 3 })

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      {cubes.map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-20 h-20 border-2 border-eastern-blue-300/30 rounded-lg"
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15 + index * 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          style={{
            left: `${10 + index * 30}%`,
            top: `${10 + index * 20}%`,
          }}
        />
      ))}
    </div>
  )
}

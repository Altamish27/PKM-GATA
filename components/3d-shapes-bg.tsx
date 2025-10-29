"use client"

import { motion } from "framer-motion"

export function Shapes3DBg() {
  const shapes = [
    {
      type: "sphere",
      size: 100,
      top: "10%",
      left: "10%",
      delay: 0,
      duration: 8,
    },
    {
      type: "cube",
      size: 80,
      top: "70%",
      right: "15%",
      delay: 1,
      duration: 10,
    },
    {
      type: "sphere",
      size: 60,
      top: "50%",
      right: "5%",
      delay: 2,
      duration: 9,
    },
  ]

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {shapes.map((shape, idx) => (
        <motion.div
          key={idx}
          className={`absolute rounded-full backdrop-blur-3xl opacity-20`}
          style={{
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            background: `linear-gradient(135deg, rgba(59, 130, 246, 0.5), rgba(96, 165, 250, 0.3))`,
          }}
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

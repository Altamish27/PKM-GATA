"use client"

import { motion } from "framer-motion"

export function FloatingCodeBlocks() {
  const blocks = [
    "const gizi = 'sehat'",
    "npm start",
    "function anak() {}",
    "import { MPASI }",
    "export default GATA",
    "<anak />",
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {blocks.map((block, index) => (
        <motion.div
          key={index}
          className="absolute text-eastern-blue-300/20 font-mono text-sm border border-eastern-blue-300/20 rounded px-4 py-2 whitespace-nowrap"
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, Math.random() * 360],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          {block}
        </motion.div>
      ))}
    </div>
  )
}

"use client"

import { useEffect, useRef } from "react"

interface CodeCharacter {
  x: number
  y: number
  char: string
  speed: number
  opacity: number
}

export function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const characters = "ｦｧｨｩｪｫｬｭｮｯﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ"
    const codeRain: CodeCharacter[] = []

    for (let i = 0; i < 20; i++) {
      codeRain.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        char: characters[Math.floor(Math.random() * characters.length)],
        speed: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "rgba(47, 153, 168, 0.03)"
      ctx.font = "20px monospace"

      codeRain.forEach((drop) => {
        ctx.globalAlpha = drop.opacity
        ctx.fillStyle = `rgba(47, 153, 168, ${drop.opacity})`
        ctx.fillText(drop.char, drop.x, drop.y)

        drop.y += drop.speed

        if (drop.y > canvas.height) {
          drop.y = -20
          drop.char = characters[Math.floor(Math.random() * characters.length)]
        }
      })

      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-50"
      style={{ zIndex: 0 }}
    />
  )
}

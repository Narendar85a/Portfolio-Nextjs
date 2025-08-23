"use client"

import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"

export default function MagicalBackground() {
  const { theme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const stars: {
      x: number
      y: number
      radius: number
      alpha: number
      alphaChange: number
      speedX: number
      speedY: number
      color: string
    }[] = []

    const initStars = () => {
      stars.length = 0
      for (let i = 0; i < 80; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          alpha: Math.random(),
          alphaChange: Math.random() * 0.02 + 0.005,
          speedX: (Math.random() - 0.5) * 0.2,
          speedY: Math.random() * 0.4 + 0.2,
          color: theme === "dark" ? "#ffffff" : "#3b3b3b" // 🌙 bright white for dark, darker gray for light
        })
      }
    }

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    const drawBackground = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (theme === "dark") {
        // DARK THEME
        ctx.fillStyle = "#000000"
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        const radius = Math.max(canvas.width, canvas.height) * 0.5
        const spotlight = ctx.createRadialGradient(
          canvas.width / 2,
          0,
          0,
          canvas.width / 2,
          0,
          radius
        )
        spotlight.addColorStop(0, "#2980b9")
        spotlight.addColorStop(1, "rgba(51, 51, 51, 0)")
        ctx.fillStyle = spotlight
        ctx.fillRect(0, 0, canvas.width, canvas.height)

      } else {
        // LIGHT THEME
        ctx.fillStyle = "#ebe9e9ff"
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        const radius = Math.max(canvas.width, canvas.height) * 0.7
        const spotlight = ctx.createRadialGradient(
          canvas.width / 2,
          0,
          0,
          canvas.width / 2,
          0,
          radius
        )
        spotlight.addColorStop(0, "#a6e4ff")
        spotlight.addColorStop(1, "rgba(237, 235, 235, 0)")
        ctx.fillStyle = spotlight
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      // Stars
      stars.forEach((star) => {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)

        // Give stars a soft glow ✨
        const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3)
        if (theme === "dark") {
          gradient.addColorStop(0, `rgba(255, 255, 255, ${star.alpha})`)
          gradient.addColorStop(1, "rgba(255, 255, 255, 0)")
        } else {
          gradient.addColorStop(0, `rgba(80, 80, 80, ${star.alpha})`)
          gradient.addColorStop(1, "rgba(80, 80, 80, 0)")
        }

        ctx.fillStyle = gradient
        ctx.fill()

        // Twinkle
        star.alpha += star.alphaChange
        if (star.alpha <= 0 || star.alpha >= 1) {
          star.alphaChange *= -1
        }

        // Movement
        star.x += star.speedX
        star.y += star.speedY

        // Reset
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }
        if (star.x > canvas.width) star.x = 0
        if (star.x < 0) star.x = canvas.width
      })
    }

    const animate = () => {
      drawBackground()
      requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  )
}

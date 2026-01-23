"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const stars: { x: number; y: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
      })
    }

    const animate = () => {
      ctx.fillStyle = "#0a0a0f"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener("resize", resizeCanvas)
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />
}

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      <StarField />
      
      <div className="text-center space-y-8 px-4">
        <h1 className="text-6xl md:text-8xl font-extralight tracking-[0.2em] text-foreground">
          NEBULA NOTES
        </h1>
        
        <p className="text-sm md:text-base tracking-[0.3em] text-muted-foreground uppercase">
          An interactive experience of the mind
        </p>
        
        <p className="text-sm text-muted-foreground/70">
          Explore the infinite possibilities of your ideas
        </p>
        
        <Link href="/auth/login">
          <Button 
            variant="outline" 
            size="lg"
            className="mt-8 px-8 py-6 text-sm tracking-[0.2em] uppercase border-muted-foreground/30 bg-transparent hover:border-muted-foreground/50 hover:bg-muted/20 transition-all duration-300"
          >
            Enter Experience
            <ArrowRight className="ml-3 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}

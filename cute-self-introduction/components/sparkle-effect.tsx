"use client"

import { useEffect, useState } from "react"

interface Sparkle {
  id: number
  left: number
  top: number
  size: number
  delay: number
  duration: number
}

export function SparkleEffect() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    const newSparkles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 5,
      duration: 1.5 + Math.random() * 2,
    }))
    setSparkles(newSparkles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute animate-twinkle"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: `${sparkle.duration}s`,
          }}
        >
          <svg 
            width={sparkle.size} 
            height={sparkle.size} 
            viewBox="0 0 24 24" 
            className="text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]"
            fill="currentColor"
          >
            <path d="M12 0L13 9L22 12L13 15L12 24L11 15L2 12L11 9L12 0Z"/>
          </svg>
        </div>
      ))}
    </div>
  )
}

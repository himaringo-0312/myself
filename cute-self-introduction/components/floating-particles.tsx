"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  type: "heart" | "star" | "sparkle" | "flower" | "butterfly" | "cloud" | "cherry" | "moon"
  color: string
  rotation: number
}

const colors = [
  "text-pink-300/60",
  "text-rose-200/70", 
  "text-purple-200/60",
  "text-sky-200/60",
  "text-amber-200/60",
]

function ParticleIcon({ type, size }: { type: Particle["type"]; size: number }) {
  switch (type) {
    case "heart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      )
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7.2-6.3-4.6-6.3 4.6 2.3-7.2-6-4.4h7.6L12 2z"/>
        </svg>
      )
    case "sparkle":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z"/>
        </svg>
      )
    case "flower":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="3" opacity="0.9"/>
          <ellipse cx="12" cy="5" rx="2.5" ry="4"/>
          <ellipse cx="12" cy="19" rx="2.5" ry="4"/>
          <ellipse cx="5" cy="12" rx="4" ry="2.5"/>
          <ellipse cx="19" cy="12" rx="4" ry="2.5"/>
          <ellipse cx="7" cy="7" rx="2.5" ry="3.5" transform="rotate(-45 7 7)"/>
          <ellipse cx="17" cy="7" rx="2.5" ry="3.5" transform="rotate(45 17 7)"/>
          <ellipse cx="7" cy="17" rx="2.5" ry="3.5" transform="rotate(45 7 17)"/>
          <ellipse cx="17" cy="17" rx="2.5" ry="3.5" transform="rotate(-45 17 17)"/>
        </svg>
      )
    case "butterfly":
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor">
          <ellipse cx="10" cy="10" rx="8" ry="6" opacity="0.9"/>
          <ellipse cx="22" cy="10" rx="8" ry="6" opacity="0.9"/>
          <ellipse cx="10" cy="20" rx="6" ry="5" opacity="0.8"/>
          <ellipse cx="22" cy="20" rx="6" ry="5" opacity="0.8"/>
          <ellipse cx="16" cy="16" rx="1.5" ry="8"/>
          <path d="M14 6 Q12 2 10 0" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
          <path d="M18 6 Q20 2 22 0" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      )
    case "cloud":
      return (
        <svg width={size} height={size} viewBox="0 0 32 24" fill="currentColor">
          <ellipse cx="10" cy="16" rx="8" ry="6" opacity="0.8"/>
          <ellipse cx="22" cy="16" rx="8" ry="6" opacity="0.8"/>
          <ellipse cx="16" cy="12" rx="10" ry="8" opacity="0.9"/>
          <ellipse cx="8" cy="12" rx="6" ry="5" opacity="0.7"/>
          <ellipse cx="24" cy="12" rx="6" ry="5" opacity="0.7"/>
        </svg>
      )
    case "cherry":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="8" cy="16" r="5"/>
          <circle cx="16" cy="18" r="4"/>
          <path d="M8 11 Q10 4 16 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M16 14 Q17 8 16 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <ellipse cx="18" cy="3" rx="3" ry="2" opacity="0.7"/>
        </svg>
      )
    case "moon":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
        </svg>
      )
    default:
      return null
  }
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const types: Particle["type"][] = ["heart", "star", "sparkle", "flower", "butterfly", "cloud", "cherry", "moon"]
    const newParticles = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 14,
      duration: 12 + Math.random() * 10,
      size: 18 + Math.random() * 18,
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 20 - 10,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute ${particle.color} animate-float-up`}
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            transform: `rotate(${particle.rotation}deg)`,
          }}
        >
          <div className="animate-float-side" style={{ animationDelay: `${particle.delay * 0.5}s` }}>
            <ParticleIcon type={particle.type} size={particle.size} />
          </div>
        </div>
      ))}
    </div>
  )
}

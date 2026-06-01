"use client"

import { useState } from "react"

interface SkillTagProps {
  skill: string
  variant: "primary" | "secondary" | "accent"
  delay: number
}

const variantStyles = {
  primary: "bg-gradient-to-r from-primary/20 to-primary/10 text-primary border-primary/30 hover:from-primary/30 hover:to-primary/20",
  secondary: "bg-gradient-to-r from-secondary/40 to-secondary/20 text-secondary-foreground border-secondary/50 hover:from-secondary/50 hover:to-secondary/30",
  accent: "bg-gradient-to-r from-accent/30 to-accent/15 text-accent-foreground border-accent/40 hover:from-accent/40 hover:to-accent/25",
}

export function SkillTag({ skill, variant, delay }: SkillTagProps) {
  const [isActive, setIsActive] = useState(false)

  return (
    <button
      onClick={() => setIsActive(!isActive)}
      className={`px-5 py-2.5 rounded-full text-sm font-semibold border backdrop-blur-sm transition-all duration-300 animate-bounce-in ${
        isActive 
          ? "scale-110 shadow-lg" 
          : "hover:scale-105"
      } ${variantStyles[variant]}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {skill}
    </button>
  )
}

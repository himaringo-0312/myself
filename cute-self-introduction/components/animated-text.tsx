"use client"

import { useState, useEffect } from "react"

interface AnimatedTextProps {
  text: string
  delay?: number
  className?: string
}

export function AnimatedText({ text, delay = 0, className = "" }: AnimatedTextProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      let index = 0
      const interval = setInterval(() => {
        if (index <= text.length) {
          setDisplayedText(text.slice(0, index))
          index++
        } else {
          clearInterval(interval)
          setIsComplete(true)
        }
      }, 60)

      return () => clearInterval(interval)
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, delay])

  return (
    <span className={className}>
      {displayedText}
      {!isComplete && (
        <span className="inline-block w-0.5 h-[1em] bg-primary ml-1 animate-pulse" />
      )}
    </span>
  )
}

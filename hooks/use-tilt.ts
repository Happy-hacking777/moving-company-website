"use client"

import { useRef, useEffect, useState } from "react"

interface TiltOptions {
  max?: number
  scale?: number
  speed?: number
}

export const useTilt = (options: TiltOptions = {}) => {
  const { max = 15, scale = 1.02, speed = 400 } = options
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)")

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const xPercent = (x / rect.width - 0.5) * 2
      const yPercent = (y / rect.height - 0.5) * 2

      const rotateY = xPercent * max
      const rotateX = -yPercent * max

      setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`)
    }

    const handleMouseLeave = () => {
      setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)")
    }

    element.addEventListener("mousemove", handleMouseMove)
    element.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      element.removeEventListener("mousemove", handleMouseMove)
      element.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [max, scale])

  return { ref, transform }
}

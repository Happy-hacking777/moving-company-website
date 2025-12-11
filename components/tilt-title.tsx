"use client"

import type React from "react"

import { useRef, useEffect, useState } from "react"

interface TiltTitleProps {
  children: React.ReactNode
  className?: string
}

export function TiltTitle({ children, className = "" }: TiltTitleProps) {
  const titleRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!titleRef.current) return
      if (!isHovering) return

      const rect = titleRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const angleX = ((e.clientY - centerY) / rect.height) * 15
      const angleY = ((e.clientX - centerX) / rect.width) * 15

      titleRef.current.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`
    }

    const handleMouseLeave = () => {
      if (titleRef.current) {
        titleRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)"
      }
      setIsHovering(false)
    }

    const element = titleRef.current
    if (element) {
      element.addEventListener("mousemove", handleMouseMove)
      element.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        element.removeEventListener("mousemove", handleMouseMove)
        element.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [isHovering])

  return (
    <div
      ref={titleRef}
      onMouseEnter={() => setIsHovering(true)}
      className={`transition-transform duration-100 ${className}`}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  )
}

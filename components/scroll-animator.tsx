"use client"

import type React from "react"
import { useEffect, useRef } from "react"

interface ScrollAnimatorProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export const ScrollAnimator: React.FC<ScrollAnimatorProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-scroll-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-5 ${className}`}
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
      <style jsx>{`
        .animate-scroll-in {
          animation: scrollFadeInUp 0.7s ease-out forwards;
        }

        @keyframes scrollFadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

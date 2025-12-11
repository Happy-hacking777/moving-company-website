"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Package, Users, Globe, AlertCircle } from "lucide-react"
import { useTilt } from "@/hooks/use-tilt"
import { TiltTitle } from "./tilt-title"

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay?: number
}

function ServiceCard({ icon, title, description, delay = 0 }: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { ref: tiltRef, transform } = useTilt({ max: 10, scale: 1.01, speed: 400 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in-view")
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
      className="opacity-0 translate-y-8 transition-all duration-700"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        ref={tiltRef}
        style={{
          transform: transform,
          transition: "transform 0.1s ease-out",
        }}
      >
        <Card className="p-8 h-full bg-white border-2 border-[#2C2C2C] shadow-none hover:shadow-xl transition-all duration-300 hover:border-[#E8A39C] rounded-xl">
          <div className="text-[#D4F154] mb-4 w-8 h-8 bg-[#2C2C2C] rounded-lg p-1.5 flex items-center justify-center">
            {icon}
          </div>
          <h3 className="text-xl font-bold text-[#2C2C2C] mb-3 leading-tight">{title}</h3>
          <p className="text-[#2C2C2C] text-sm leading-relaxed opacity-75">{description}</p>
        </Card>
      </div>
    </div>
  )
}

export default function Services() {
  const services = [
    {
      icon: <Package className="w-5 h-5" />,
      title: "Vollservice Umzug",
      description: "Komplettservice inkl. Verpackung, Transport und Aufbau. Ideal für einen sorgenfreien Umzug.",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Umzugshelfer / Moving Labor",
      description:
        "Professionelle Unterstützung beim Tragen, Einladen und Montieren. Flexible Stundenpakete verfügbar.",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "Internationaler Umzug",
      description:
        "Koordination und Durchführung internationaler Umzüge innerhalb Europas. Sicher, organisiert und zuverlässig.",
    },
    {
      icon: <AlertCircle className="w-5 h-5" />,
      title: "Halteverbotszone einrichten",
      description: "Beantragung und Aufstellung offizieller Halteverbotsschilder für einen reibungslosen Umzugstag.",
    },
  ]

  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-section-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.05 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-24 px-6 bg-white opacity-0">
      <div className="max-w-7xl mx-auto">
        <TiltTitle>
          <h2 className="text-4xl md:text-5xl font-black text-[#2C2C2C] mb-16 text-center leading-tight">
            Unsere <span className="bg-[#E8A39C] px-3 py-1 rounded-xl">Leistungen</span>
          </h2>
        </TiltTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} delay={index * 100} />
          ))}
        </div>
      </div>

      <style jsx global>{`
  .opacity-0.animate-section-in {
    animation: sectionFadeIn 0.6s ease-out forwards;
  }

  .opacity-0.animate-in-view {
    animation: slideUpFade 0.8s ease-out forwards;
  }

  div:nth-child(1) {
    animation-delay: 0.1s;
  }

  div:nth-child(2) {
    animation-delay: 0.2s;
  }

  div:nth-child(3) {
    animation-delay: 0.3s;
  }

  div:nth-child(4) {
    animation-delay: 0.4s;
  }

  @keyframes sectionFadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideUpFade {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`}</style>
    </section>
  )
}

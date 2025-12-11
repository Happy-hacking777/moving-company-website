"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { TiltTitle } from "./tilt-title"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-section-in")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-24 px-6 bg-white opacity-0">
      <div className="max-w-3xl mx-auto">
        <TiltTitle>
          <h2 className="text-4xl md:text-5xl font-black text-[#2C2C2C] mb-12 leading-tight">
            <span className="bg-[#D4F154] px-3 py-1 rounded-xl">Über</span> uns
          </h2>
        </TiltTitle>

        <div className="space-y-8">
          <p className="text-lg text-[#2C2C2C] leading-relaxed font-medium">
            ANV Hansekontor GmbH ist ein zuverlässiges deutsches Umzugsunternehmen, das strukturierte Planung, geschulte
            Teams und klare Abläufe bietet. Wir arbeiten präzise, pünktlich und kundenorientiert. Unser Anspruch ist ein
            reibungsloser, fair kalkulierter und stressfreier Umzug für Privat- und Geschäftskunden.
          </p>

          <p className="text-lg text-[#2C2C2C] leading-relaxed font-medium">
            Mit über einem Jahrzehnt Erfahrung in der Umzugsbranche verstehen wir die Anforderungen und
            Herausforderungen, die mit einem Umzug verbunden sind. Unser Team ist ausgebildet, versichert und
            verpflichtet sich zu höchsten Standards bei jedem Projekt.
          </p>

          <Button
            className="px-8 py-6 text-base font-bold bg-[#E8A39C] text-white hover:bg-[#d8938c] rounded-xl transition-all hover:shadow-lg hover:scale-105 duration-300"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Mehr erfahren
          </Button>
        </div>
      </div>

      <style jsx>{`
        .opacity-0.animate-section-in {
          animation: sectionFadeIn 0.6s ease-out forwards;
        }

        @keyframes sectionFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  )
}

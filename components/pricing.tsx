"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { TiltTitle } from "./tilt-title"

export default function Pricing() {
  const [isExpanded, setIsExpanded] = useState(false)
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

  const pricingData = [
    { type: "1-Zimmer Wohnung", price: "350 EUR" },
    { type: "2-Zimmer Wohnung", price: "490 EUR" },
    { type: "3-Zimmer Wohnung", price: "690 EUR" },
    { type: "4-Zimmer Wohnung", price: "850 EUR" },
    { type: "5-Zimmer Wohnung", price: "1050 EUR" },
    { type: "Büroumzug (bis 50 m²)", price: "550 EUR" },
    { type: "Büroumzug (bis 100 m²)", price: "850 EUR" },
    { type: "Lagerung (pro Monat)", price: "120 EUR" },
    { type: "Möbelmontage (Stunde)", price: "65 EUR" },
    { type: "Zusätzliche Umzugshelfer (Stunde)", price: "55 EUR" },
  ]

  return (
    <section ref={sectionRef} id="pricing" className="py-24 px-6 bg-white opacity-0">
      <div className="max-w-3xl mx-auto">
        <TiltTitle>
          <h2 className="text-4xl md:text-5xl font-black text-[#2C2C2C] mb-6 text-center leading-tight">
            <span className="bg-[#D4F154] px-3 py-1 rounded-xl">Preise</span>
          </h2>
        </TiltTitle>
        <p className="text-center text-[#2C2C2C] mb-12 text-lg font-medium opacity-75">
          Transparente Preisgestaltung für alle Umzugsservices
        </p>

        <div className="space-y-4">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full px-6 py-6 bg-[#D4F154] text-[#2C2C2C] hover:bg-[#c3e040] rounded-xl font-bold flex items-center justify-between transition-all hover:shadow-lg hover:scale-105 text-base"
          >
            <span>Preisliste anzeigen</span>
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
          </Button>

          {isExpanded && (
            <div className="bg-white border-2 border-[#2C2C2C] rounded-xl overflow-hidden animate-expand shadow-lg">
              <div className="divide-y-2 divide-[#2C2C2C]">
                {pricingData.map((item, index) => (
                  <div
                    key={index}
                    className="px-6 py-4 flex items-center justify-between hover:bg-[#D4F154]/20 transition-colors"
                    style={{
                      animationDelay: `${index * 30}ms`,
                    }}
                  >
                    <span className="text-[#2C2C2C] font-medium">{item.type}</span>
                    <span className="text-[#2C2C2C] font-bold">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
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

        @keyframes expand {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            max-height: 1000px;
            transform: translateY(0);
          }
        }

        .animate-expand {
          animation: expand 0.4s ease-out;
        }
      `}</style>
    </section>
  )
}

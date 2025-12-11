"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import OfferConfigurator from "./offer-configurator"
import Image from "next/image"

const TypingAnimation = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("")

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, index + 1))
      index++
      if (index >= text.length) {
        clearInterval(interval)
      }
    }, 40)
    return () => clearInterval(interval)
  }, [text])

  return <span>{displayedText}</span>
}

export default function Hero() {
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false)

  return (
    <section id="home" className="relative py-20 md:py-32 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-5xl md:text-7xl font-black text-[#2C2C2C] leading-tight mb-6">
                <TypingAnimation text="Umzug." />
                <br />
                <span className="bg-[#D4F154] px-3 py-2 inline-block rounded-xl">Einfach.</span>
                <br />
                <TypingAnimation text="Stressfrei." />
              </h1>
              <p className="text-lg text-[#2C2C2C] leading-relaxed mt-6">
                Mit ANV Hansekontor erleben Sie einen reibungslosen Umzug von Anfang bis Ende. Professionell,
                zuverlässig und fair kalkuliert.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                className="px-8 py-6 text-base font-bold bg-[#D4F154] text-[#2C2C2C] hover:bg-[#c3e040] rounded-xl transition-all hover:shadow-lg hover:scale-105"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              >
                Leistungen ansehen
              </Button>
              <Button
                className="px-8 py-6 text-base font-bold border-2 border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#FAFAF8] rounded-xl transition-all bg-white"
                onClick={() => setIsConfiguratorOpen(true)}
              >
                Angebot anfordern
              </Button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative h-96 md:h-full animate-slide-up flex items-center justify-center">
            <Image
              src="/moving-illustration.png"
              alt="Umzug Illustration"
              width={800}
              height={500}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>
      </div>

      <OfferConfigurator isOpen={isConfiguratorOpen} onClose={() => setIsConfiguratorOpen(false)} />

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out 0.2s both;
        }
      `}</style>
    </section>
  )
}
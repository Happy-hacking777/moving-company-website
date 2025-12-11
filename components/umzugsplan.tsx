"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Truck, ArrowRight } from "lucide-react"
import { useTilt } from "@/hooks/use-tilt"
import { TiltTitle } from "./tilt-title"

interface Step {
  id: number
  title: string
  shortDesc: string
  fullDesc: string
  icon: React.ReactNode
}

const steps: Step[] = [
  {
    id: 1,
    title: "Anfrage und Planung",
    shortDesc: "Kontaktieren Sie uns und erhalten Sie ein maßgeschneidertes Angebot.",
    fullDesc:
      "Wir nehmen Ihre Anfrage auf, besprechen Ihre Wünsche und erstellen einen detaillierten Plan für Ihren Umzug. Sie erhalten ein verbindliches, faires Angebot.",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "Vorbereitung und Verpackung",
    shortDesc: "Professionelle Vorbereitung und hochwertige Verpackung Ihrer Gegenstände.",
    fullDesc:
      "Unser Team kümmert sich um die Vorbereitung und Verpackung. Optional übernehmen wir den kompletten Service mit Profi-Materialien.",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "Transport und Umzugstag",
    shortDesc: "Der große Tag: Sicherer Transport und professionelle Ladung.",
    fullDesc:
      "Am Umzugstag kümmern sich unsere erfahrenen Teams um An- und Ausladen, Transport und fachgerechte Handhabung Ihrer Möbel und Gegenstände.",
    icon: <Truck className="w-6 h-6" />,
  },
  {
    id: 4,
    title: "Aufbau und Nachbetreuung",
    shortDesc: "Aufbau Ihrer Möbel und persönliche Betreuung im neuen Zuhause.",
    fullDesc:
      "Wir helfen beim Aufbau der Möbel und stellen sicher, dass alles nach Ihren Wünschen arrangiert ist. Bei Fragen stehen wir immer zur Verfügung.",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
]

function UmzugsplanCard({ step, isActive, onClick }: { step: Step; isActive: boolean; onClick: () => void }) {
  const { ref: tiltRef, transform } = useTilt({ max: 8, scale: 1.01, speed: 300 })

  return (
    <div
      ref={tiltRef}
      style={{
        transform: transform,
        transition: "transform 0.1s ease-out",
      }}
    >
      <button onClick={onClick} className="text-left focus:outline-none group w-full h-full">
        <Card
          className={`p-6 rounded-xl transition-all duration-300 cursor-pointer border-fletch h-full ${
            isActive
              ? "bg-[#d4f154] border-[#2c2c2c] shadow-lg"
              : "bg-white border-[#2c2c2c] hover:bg-[#fafaf8] hover:shadow-md"
          }`}
        >
          <div
            className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 font-black text-2xl border-fletch ${
              isActive ? "bg-white text-[#d4f154] border-[#2c2c2c]" : "bg-[#e8a39c] text-white border-[#2c2c2c]"
            }`}
          >
            {step.id}
          </div>

          <h3 className="text-lg font-black text-[#2c2c2c] mb-2 leading-tight group-hover:text-[#d4f154] transition-colors">
            {step.title}
          </h3>

          <p className="text-sm text-[#2c2c2c] leading-relaxed font-medium">{step.shortDesc}</p>

          {isActive && (
            <div className="mt-4 pt-4 border-t-2 border-[#2c2c2c]">
              <p className="text-sm text-[#2c2c2c] leading-relaxed font-semibold">{step.fullDesc}</p>
            </div>
          )}
        </Card>
      </button>
    </div>
  )
}

export default function Umzugsplan() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <section id="umzugsplan" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-black text-[#e8a39c] tracking-widest">IHR WEG</span>
          </div>
          <TiltTitle>
            <h2 className="text-4xl md:text-6xl font-black text-[#2c2c2c] mb-4 leading-tight">
              Ihr <span className="text-[#d4f154] bg-[#2c2c2c] px-2 py-1 rounded-lg inline-block">Umzugsweg</span>
            </h2>
          </TiltTitle>
          <p className="text-lg text-[#2c2c2c] font-semibold mt-6">
            Vier einfache Schritte zu einem stressfreien Umzug
          </p>
        </div>

        <div className="relative">
          {/* Progress line with gradient animation */}
          <div className="hidden md:block absolute top-24 left-[6%] right-[6%] h-1 bg-[#fafaf8] border-fletch z-0" />
          <div
            className="hidden md:block absolute top-24 left-[6%] h-1 bg-gradient-to-r from-[#d4f154] to-[#e8a39c] z-0 transition-all duration-500"
            style={{
              width: activeStep ? `${(activeStep / steps.length) * 100 - 10}%` : "0%",
            }}
          />

          {/* Steps grid with enhanced spacing */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10 mb-12">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <UmzugsplanCard
                  step={step}
                  isActive={activeStep === step.id}
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                />
                {step.id < steps.length && (
                  <div className="hidden md:flex mt-6 text-[#d4f154]">
                    <ArrowRight className="w-6 h-6 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile progress indicator with Fletch styling */}
          <div className="md:hidden flex justify-center gap-2 mt-8">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                className={`rounded-full transition-all duration-300 border-2 border-[#2c2c2c] ${
                  activeStep === step.id ? "w-8 h-3 bg-[#d4f154]" : "w-3 h-3 bg-white hover:bg-[#fafaf8]"
                }`}
                aria-label={`Step ${step.id}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#2c2c2c] font-semibold mb-6 text-lg">
            Bereit für Ihren Umzug? <span className="text-[#e8a39c]">Kontaktieren Sie uns noch heute</span> für ein
            unverbindliches Angebot.
          </p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 bg-[#d4f154] text-[#2c2c2c] rounded-xl font-black border-2 border-[#2c2c2c] hover:shadow-lg hover:scale-105 transition-all duration-300 text-lg"
          >
            Angebot anfordern
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.6s ease-out;
        }
      `}</style>
    </section>
  )
}

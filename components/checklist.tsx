"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { TiltTitle } from "./tilt-title"

export default function Checklist() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitted(true)
      setEmail("")

      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section ref={sectionRef} id="checklist" className="py-24 px-6 bg-white opacity-0">
      <div className="max-w-2xl mx-auto text-center">
        <TiltTitle>
          <h2 className="text-4xl md:text-5xl font-black text-[#2C2C2C] mb-6 leading-tight">
            Umzugscheckliste <span className="bg-[#E8A39C] px-3 py-1 rounded-xl">herunterladen</span>
          </h2>
        </TiltTitle>
        <p className="text-lg text-[#2C2C2C] mb-12 leading-relaxed opacity-75">
          Laden Sie unsere kostenlose Umzugscheckliste herunter und behalten Sie den Überblick über alle wichtigen
          Aufgaben vor, während und nach dem Umzug.
        </p>

        {submitted ? (
          <div className="bg-white border-2 border-[#D4F154] rounded-xl px-6 py-4 text-center animate-success-pop">
            <p className="text-[#2C2C2C] font-bold">✓ Vielen Dank! Bitte überprüfen Sie Ihr Email-Postfach.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="E-Mail-Adresse eingeben"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-3 border-2 border-[#2C2C2C] rounded-xl text-[#2C2C2C] placeholder-[#2C2C2C]/50 focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:border-[#D4F154] transition-all font-medium"
            />
            <Button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-[#E8A39C] text-white hover:bg-[#d8938c] rounded-xl font-bold transition-all hover:shadow-lg hover:scale-105 duration-300"
            >
              {loading ? "Wird gesendet..." : "PDF herunterladen"}
            </Button>
          </form>
        )}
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

        @keyframes successPop {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-success-pop {
          animation: successPop 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}

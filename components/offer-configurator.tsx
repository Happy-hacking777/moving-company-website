"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { X, Check } from "lucide-react"

interface ConfiguratorProps {
  isOpen: boolean
  onClose: () => void
}

const PRICING_BASE = {
  "1-zimmer": 350,
  "2-zimmer": 490,
  "3-zimmer": 690,
  "4-plus-zimmer": 850,
}

const DISTANCE_SURCHARGE = {
  city: 0,
  "50km": 150,
  "over-50km": 300,
}

const FLOOR_SURCHARGE = {
  "ground-with-elevator": 0,
  "2-3-no-elevator": 120,
  "4-plus-no-elevator": 250,
}

export default function OfferConfigurator({ isOpen, onClose }: ConfiguratorProps) {
  const [step, setStep] = useState(1)
  const [apartmentSize, setApartmentSize] = useState("")
  const [distance, setDistance] = useState("")
  const [floor, setFloor] = useState("")
  const [estimatedPrice, setEstimatedPrice] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    moveDate: "",
    message: "",
    privacy: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  const handleCalculate = () => {
    if (!apartmentSize || !distance || !floor) return

    const basePrice = PRICING_BASE[apartmentSize as keyof typeof PRICING_BASE] || 350
    let surcharge = DISTANCE_SURCHARGE[distance as keyof typeof DISTANCE_SURCHARGE] || 0
    surcharge += FLOOR_SURCHARGE[floor as keyof typeof FLOOR_SURCHARGE] || 0

    const total = basePrice + surcharge
    setEstimatedPrice(total)

    // Smooth scroll to step 2
    setTimeout(() => {
      setStep(2)
      if (contentRef.current) {
        contentRef.current.scrollTop = 0
      }
    }, 100)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.privacy) {
      alert("Bitte akzeptieren Sie die Datenschutzerklärung.")
      return
    }
    setSubmitted(true)
    setTimeout(() => {
      onClose()
      resetForm()
    }, 3000)
  }

  const resetForm = () => {
    setStep(1)
    setApartmentSize("")
    setDistance("")
    setFloor("")
    setEstimatedPrice(0)
    setFormData({
      name: "",
      email: "",
      phone: "",
      moveDate: "",
      message: "",
      privacy: false,
    })
    setSubmitted(false)
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden animate-modal-open border-2 border-[#2C2C2C]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-[#D4F154] rounded-lg transition-all z-10 hover:scale-110"
        >
          <X className="w-6 h-6 text-[#2C2C2C]" />
        </button>

        {/* Modal Content */}
        <div ref={contentRef} className="overflow-y-auto h-full p-8 space-y-6">
          {!submitted ? (
            <>
              {step === 1 ? (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h2 className="text-3xl font-black text-[#2C2C2C] mb-2">Ihr Umzug in wenigen Schritten</h2>
                    <p className="text-[#2C2C2C] opacity-70 font-medium">
                      Beantworten Sie ein paar Fragen und erhalten Sie eine erste Kostenschätzung.
                    </p>
                  </div>

                  {/* Question 1 */}
                  <div>
                    <label className="block text-sm font-bold text-[#2C2C2C] mb-3 uppercase tracking-tight">
                      Wie groß ist Ihre Wohnung?
                    </label>
                    <div className="space-y-2">
                      {[
                        { key: "1-zimmer", label: "1 Zimmer" },
                        { key: "2-zimmer", label: "2 Zimmer" },
                        { key: "3-zimmer", label: "3 Zimmer" },
                        { key: "4-plus-zimmer", label: "4+ Zimmer" },
                      ].map((option) => (
                        <button
                          key={option.key}
                          onClick={() => setApartmentSize(option.key)}
                          className={`w-full p-4 text-left rounded-xl border-2 transition-all font-bold ${
                            apartmentSize === option.key
                              ? "border-[#2C2C2C] bg-[#D4F154] text-[#2C2C2C] shadow-lg scale-105"
                              : "border-[#2C2C2C] bg-white text-[#2C2C2C] hover:bg-[#D4F154]/10 hover:scale-102"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 2 */}
                  <div>
                    <label className="block text-sm font-bold text-[#2C2C2C] mb-3 uppercase tracking-tight">
                      Wie weit ist die neue Adresse entfernt?
                    </label>
                    <div className="space-y-2">
                      {[
                        { key: "city", label: "Innerhalb der Stadt" },
                        { key: "50km", label: "Bis 50 km" },
                        { key: "over-50km", label: "Über 50 km" },
                      ].map((option) => (
                        <button
                          key={option.key}
                          onClick={() => setDistance(option.key)}
                          className={`w-full p-4 text-left rounded-xl border-2 transition-all font-bold ${
                            distance === option.key
                              ? "border-[#2C2C2C] bg-[#E8A39C] text-[#2C2C2C] shadow-lg scale-105"
                              : "border-[#2C2C2C] bg-white text-[#2C2C2C] hover:bg-[#E8A39C]/10 hover:scale-102"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 3 */}
                  <div>
                    <label className="block text-sm font-bold text-[#2C2C2C] mb-3 uppercase tracking-tight">
                      In welcher Etage wohnen Sie und gibt es einen Aufzug?
                    </label>
                    <div className="space-y-2">
                      {[
                        { key: "ground-with-elevator", label: "Erdgeschoss oder 1. Etage mit Aufzug" },
                        { key: "2-3-no-elevator", label: "2.-3. Etage ohne Aufzug" },
                        { key: "4-plus-no-elevator", label: "4.+ Etage ohne Aufzug" },
                      ].map((option) => (
                        <button
                          key={option.key}
                          onClick={() => setFloor(option.key)}
                          className={`w-full p-4 text-left rounded-xl border-2 transition-all font-bold ${
                            floor === option.key
                              ? "border-[#2C2C2C] bg-[#D4F154] text-[#2C2C2C] shadow-lg scale-105"
                              : "border-[#2C2C2C] bg-white text-[#2C2C2C] hover:bg-[#D4F154]/10 hover:scale-102"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleCalculate}
                    disabled={!apartmentSize || !distance || !floor}
                    className="w-full px-6 py-4 bg-[#D4F154] text-[#2C2C2C] hover:bg-[#c3e040] rounded-xl font-black border-2 border-[#2C2C2C] transition-all hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 uppercase tracking-tight"
                  >
                    Kostenschätzung anzeigen
                  </button>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h2 className="text-2xl font-black text-[#2C2C2C] mb-4">Ihre unverbindliche Kostenschätzung</h2>
                    <div className="bg-[#E8A39C]/10 border-2 border-[#E8A39C] rounded-xl p-6 mb-6">
                      <p className="text-sm font-bold text-[#2C2C2C] uppercase tracking-tight mb-2">
                        Geschätzte Kosten
                      </p>
                      <p className="text-4xl font-black text-[#2C2C2C] mb-4">
                        ca. {estimatedPrice} <span className="text-lg">EUR</span>
                      </p>
                      <p className="text-sm text-[#2C2C2C] opacity-70 leading-relaxed">
                        Diese Kalkulation ist unverbindlich und dient nur als erste Orientierung. Ein verbindliches
                        Angebot erhalten Sie nach Prüfung durch unser Team.
                      </p>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <div>
                    <h3 className="text-lg font-black text-[#2C2C2C] mb-4 uppercase tracking-tight">
                      Ihre Kontaktdaten
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[#2C2C2C] mb-2 uppercase tracking-tight">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:bg-[#D4F154]/5 transition-all font-medium"
                          placeholder="Ihr Name"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2C2C2C] mb-2 uppercase tracking-tight">
                          E-Mail
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:bg-[#D4F154]/5 transition-all font-medium"
                          placeholder="ihr@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2C2C2C] mb-2 uppercase tracking-tight">
                          Telefon
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:bg-[#D4F154]/5 transition-all font-medium"
                          placeholder="+49 ..."
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2C2C2C] mb-2 uppercase tracking-tight">
                          Wunschtermin für den Umzug (optional)
                        </label>
                        <input
                          type="date"
                          value={formData.moveDate}
                          onChange={(e) => setFormData({ ...formData, moveDate: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:bg-[#D4F154]/5 transition-all font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#2C2C2C] mb-2 uppercase tracking-tight">
                          Nachricht
                        </label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-[#2C2C2C] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4F154] focus:bg-[#D4F154]/5 transition-all resize-none font-medium"
                          rows={4}
                          placeholder="Weitere Informationen zu Ihrem Umzug..."
                        />
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-[#D4F154]/10 rounded-xl border border-[#D4F154]">
                        <input
                          type="checkbox"
                          id="privacy"
                          required
                          checked={formData.privacy}
                          onChange={(e) => setFormData({ ...formData, privacy: e.target.checked })}
                          className="mt-1 w-5 h-5 rounded border-2 border-[#2C2C2C] accent-[#D4F154] cursor-pointer"
                        />
                        <label
                          htmlFor="privacy"
                          className="text-sm text-[#2C2C2C] font-medium cursor-pointer leading-relaxed"
                        >
                          Ich stimme der Verarbeitung meiner Daten gemäß Datenschutzerklärung zu.
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full px-6 py-4 bg-[#E8A39C] text-[#2C2C2C] hover:bg-[#d98980] rounded-xl font-black border-2 border-[#2C2C2C] transition-all hover:shadow-lg hover:scale-105 uppercase tracking-tight"
                      >
                        Verbindliches Angebot anfordern
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
              <div className="w-16 h-16 bg-[#D4F154] rounded-full flex items-center justify-center mb-6 border-2 border-[#2C2C2C]">
                <Check className="w-8 h-8 text-[#2C2C2C]" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black text-[#2C2C2C] mb-2">Vielen Dank!</h3>
              <p className="text-[#2C2C2C] opacity-70 font-medium">
                Wir melden uns schnellstmöglich mit einem Angebot bei Ihnen.
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes modalOpen {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-modal-open {
          animation: modalOpen 0.3s ease-out;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }

        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  )
}

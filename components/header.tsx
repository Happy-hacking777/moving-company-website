"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: "Startseite", href: "#home" },
    { label: "Leistungen", href: "#services" },
    { label: "Preise", href: "#pricing" },
    { label: "Umzugscheckliste", href: "#checklist" },
    { label: "Über uns", href: "#about" },
    { label: "Kontakt", href: "#contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex-shrink-0">
          <h1 className="text-xl font-bold text-[#2C2C2C] tracking-tight">
            ANV <span className="bg-[#D4F154] px-2 py-1 rounded">Hansekontor</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#2C2C2C] hover:text-[#D4F154] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#2C2C2C]"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t-2 border-[#2C2C2C] bg-white">
          <div className="px-6 py-4 space-y-3 flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#2C2C2C] hover:text-[#D4F154] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

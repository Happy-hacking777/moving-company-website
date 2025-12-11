import { Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact" className="border-t-2 border-[#2C2C2C] bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-[#2C2C2C] mb-6">
              ANV <span className="bg-[#D4F154] px-2 py-1 rounded">Hansekontor</span>
            </h3>
            <p className="text-[#2C2C2C] text-sm leading-relaxed opacity-75">
              Ihr zuverlässiger Partner für professionelle Umzüge in Deutschland und Europa.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-[#2C2C2C] mb-4 text-sm">Kontakt</h4>
            <div className="space-y-3 text-sm text-[#2C2C2C] opacity-75">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Hamburg, Deutschland</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+49 (0) 40 12345678</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@anv-hansekontor.de</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-[#2C2C2C] mb-4 text-sm">Folgen Sie uns</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[#2C2C2C] hover:text-[#D4F154] transition-colors">
                <span className="text-sm font-medium">Facebook</span>
              </a>
              <a href="#" className="text-[#2C2C2C] hover:text-[#D4F154] transition-colors">
                <span className="text-sm font-medium">Instagram</span>
              </a>
              <a href="#" className="text-[#2C2C2C] hover:text-[#D4F154] transition-colors">
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-[#2C2C2C] pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-[#2C2C2C] opacity-75">
          <p>&copy; 2025 ANV Hansekontor GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D4F154] transition-colors font-medium">
              Datenschutz
            </a>
            <a href="#" className="hover:text-[#D4F154] transition-colors font-medium">
              Impressum
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

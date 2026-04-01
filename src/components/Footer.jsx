import { IceCream, Instagram, MessageCircle, MapPin, Clock } from 'lucide-react'
import { schedule } from '../data/products'

export default function Footer() {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '569XXXXXXXX'
  const igUser = import.meta.env.VITE_INSTAGRAM_USER || 'isa_helados_'

  return (
    <footer id="contacto" className="bg-dark-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo y descripción */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <IceCream className="w-8 h-8 text-green-400" />
              <span className="font-display text-2xl">Isa Helados</span>
            </div>
            <p className="text-green-100/70 font-body text-sm leading-relaxed">
              Helados artesanales y postres creativos. Endulzando tus momentos con ingredientes frescos
              y mucha creatividad.
            </p>
            <p className="mt-4 text-sm text-green-300">
              Hecho con ❤️ y mucha creatividad
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-green-300">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              {[
                { href: '#inicio', label: 'Inicio' },
                { href: '#menu', label: 'Menú' },
                { href: '#productos', label: 'Productos Estrella' },
                { href: '#nosotros', label: 'Nosotros' },
                { href: '#contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-white/70 hover:text-white text-sm font-body transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Horarios */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-green-300">
              <Clock className="w-5 h-5 inline mr-1" />
              Horarios
            </h3>
            <ul className="space-y-1.5 text-sm font-body">
              {Object.entries(schedule).map(([day, hours]) => (
                <li key={day} className="flex justify-between text-white/70">
                  <span className="capitalize">{day}</span>
                  <span>
                    {hours.open} - {hours.close}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-green-300">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-green-300 text-sm transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-green-400" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${igUser}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-accent-pink text-sm transition-colors"
                >
                  <Instagram className="w-5 h-5 text-accent-pink" />
                  @{igUser}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-accent-yellow" />
                <span>Av. Juanita 425, 8150000 Puente Alto, Región Metropolitana</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/50 text-sm font-body">
            © {new Date().getFullYear()} Isa Helados. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { QrCode, Download } from 'lucide-react'

export default function QRMenu() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // URL del menú (será la URL de deploy)
  const menuUrl = typeof window !== 'undefined' ? window.location.origin + '#menu' : ''
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(menuUrl)}&color=2D4A3E`

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-8 bg-white rounded-3xl p-8 sm:p-12 shadow-sm"
        >
          {/* QR */}
          <div className="flex-shrink-0">
            <div className="w-48 h-48 bg-white rounded-2xl p-3 border-2 border-green-200 shadow-sm">
              <img
                src={qrImageUrl}
                alt="QR del menú de Isa Helados"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Texto */}
          <div className="text-center sm:text-left flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
              <QrCode className="w-6 h-6 text-green-500" />
              <h3 className="font-display text-2xl text-dark-green">
                Menú QR
              </h3>
            </div>
            <p className="font-body text-gray-500 mb-5 leading-relaxed">
              Escanea el código QR para acceder rápidamente a nuestro menú completo desde tu celular.
              Perfecto para compartir con amigos.
            </p>
            <a
              href={qrImageUrl}
              download="isa-helados-menu-qr.png"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-dark-green hover:bg-green-800 text-white font-heading font-semibold text-sm rounded-full transition-colors"
            >
              <Download className="w-4 h-4" />
              Descargar QR
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

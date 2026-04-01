import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Instagram, ExternalLink } from 'lucide-react'

// Galería con imágenes reales de los productos
const galleryImages = [
  { id: 1, src: '/images/wafelato.png',             alt: 'Wafelato artesanal' },
  { id: 2, src: '/images/banana-split.png',         alt: 'Banana Split' },
  { id: 3, src: '/images/frappuccino-dulce-leche.png', alt: 'Frappuccino' },
  { id: 4, src: '/images/copa-isa.png',             alt: 'Copa Isa' },
  { id: 5, src: '/images/limonada-frutos-rojos.png', alt: 'Limonada Frutos Rojos' },
  { id: 6, src: '/images/milk-shake.png',           alt: 'Milk Shake' },
  { id: 7, src: '/images/taiyaki-simple.png',       alt: 'Taiyaki' },
  { id: 8, src: '/images/helado-doble.png',         alt: 'Helado Doble' },
  { id: 9, src: '/images/frappuccino-oreo.png',     alt: 'Frappuccino Oreo' },
]

export default function InstagramFeed() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const igUser = import.meta.env.VITE_INSTAGRAM_USER || 'isa_helados_'

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Instagram className="w-7 h-7 text-accent-pink" />
            <h2 className="font-display text-3xl sm:text-4xl text-dark-green">
              Síguenos en Instagram
            </h2>
          </div>
          <a
            href={`https://instagram.com/${igUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-heading font-semibold text-accent-pink hover:underline"
          >
            @{igUser}
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Grid estilo Instagram 3x3 */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {galleryImages.map((img, i) => (
            <motion.a
              key={img.id}
              href={`https://instagram.com/${igUser}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Link al perfil */}
        <div className="text-center mt-8">
          <a
            href={`https://instagram.com/${igUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-heading font-bold text-sm rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg"
          >
            <Instagram className="w-5 h-5" />
            Ver más en Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

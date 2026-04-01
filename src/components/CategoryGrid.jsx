import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { categories } from '../data/products'

// Imagen representativa por categoría (coincide con el producto destacado de cada categoría)
const categoryImages = {
  'waffles-taiyaki': '/images/wafelato.png',
  frappuccinos: '/images/frappuccino-dulce-leche.png',
  'bebidas-helado': '/images/milk-shake.png',
  limonadas: '/images/limonada-menta.png',
  'helados-artesanales': '/images/helado-doble.png',
  'helados-soft': '/images/soft-gloton.png',
  'postres-copas': '/images/copa-isa.png',
  'cafe-especialidad': '/images/espresso.png',
  frutales: '/images/jugo-frutal.png',
}

export default function CategoryGrid({ onSelectCategory }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  // Mostrar solo las categorías principales
  const mainCategories = categories.filter(
    (c) => !['conos-especiales', 'agregados', 'cafe-nescafe'].includes(c.id)
  )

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
          <h2 className="font-display text-3xl sm:text-4xl text-dark-green mb-3">
            Nuestras Categorías
          </h2>
          <p className="font-body text-gray-500 max-w-md mx-auto">
            Explora nuestra variedad de productos artesanales
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
          {mainCategories.map((cat, i) => {
            const img = categoryImages[cat.id]
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative flex flex-col items-center justify-end overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl aspect-[3/4]"
              >
                {/* Imagen de fondo */}
                {img && (
                  <img
                    src={img}
                    alt={cat.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                )}
                {/* Overlay degradado */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-green/90 via-dark-green/20 to-transparent" />
                {/* Texto */}
                <div className="relative z-10 flex flex-col items-center gap-1 pb-4 px-2">
                  <motion.span
                    className="text-2xl"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {cat.emoji}
                  </motion.span>
                  <span className="font-heading font-bold text-xs sm:text-sm text-white text-center leading-tight">
                    {cat.name}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

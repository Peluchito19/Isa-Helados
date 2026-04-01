import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Plus } from 'lucide-react'
import { products } from '../data/products'
import { formatPrice } from '../utils/formatPrice'
import useCartStore from '../store/cartStore'

export default function FeaturedProducts() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const featured = products.filter((p) => p.featured)

  const handleAdd = (product) => {
    addItem(product)
    openCart()
  }

  return (
    <section id="productos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Star className="w-6 h-6 text-accent-yellow fill-accent-yellow" />
            <h2 className="font-display text-3xl sm:text-4xl text-dark-green">
              Productos Estrella
            </h2>
            <Star className="w-6 h-6 text-accent-yellow fill-accent-yellow" />
          </div>
          <p className="font-body text-gray-500 max-w-md mx-auto">
            Los favoritos de nuestros clientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative flex flex-col sm:flex-row bg-gradient-to-br from-green-50 to-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-green-100 hover:border-green-300 transition-all duration-300"
            >
              {/* Imagen */}
              <div className="sm:w-2/5 aspect-square sm:aspect-auto overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="flex-1 p-6 flex flex-col justify-center">
                {product.badge && (
                  <span className="self-start px-3 py-1 bg-accent-pink text-white text-xs font-heading font-bold rounded-full mb-3">
                    {product.badge}
                  </span>
                )}
                <h3 className="font-display text-2xl text-dark-green mb-2">
                  {product.name}
                </h3>
                <p className="font-body text-gray-500 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-green-600">
                    {formatPrice(product.price)}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAdd(product)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white font-heading font-semibold text-sm rounded-full transition-colors"
                    aria-label={`Agregar ${product.name} al carrito`}
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

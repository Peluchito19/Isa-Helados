import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import useCartStore from '../store/cartStore'

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const handleAdd = () => {
    addItem(product)
    openCart()
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 hover:border-green-300 transition-all duration-300"
    >
      {/* Imagen */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-accent-pink text-white text-xs font-heading font-bold rounded-full shadow">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-heading font-bold text-dark-green text-lg mb-1">
          {product.name}
        </h3>
        {product.description && (
          <p className="font-body text-gray-500 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-green-600">
            {formatPrice(product.price)}
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-heading font-semibold rounded-full transition-colors"
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <Plus className="w-4 h-4" />
            Agregar
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

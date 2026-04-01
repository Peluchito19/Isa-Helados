import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { products, categories } from '../data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => !p.isAddon)
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }
    return result
  }, [activeCategory, searchQuery])

  const categoryCount = useMemo(() => {
    const counts = {}
    products
      .filter((p) => !p.isAddon)
      .forEach((p) => {
        counts[p.category] = (counts[p.category] || 0) + 1
      })
    return counts
  }, [])

  return (
    <section id="menu" className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl sm:text-4xl text-dark-green mb-3">
            Nuestro Menú
          </h2>
          <p className="font-body text-gray-500 max-w-md mx-auto">
            Descubre todos nuestros productos artesanales
          </p>
        </motion.div>

        {/* Buscador */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100 outline-none font-body text-sm transition-all"
            />
          </div>
        </div>

        {/* Tabs de categorías */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-green-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-green-100'
            }`}
          >
            Todos
          </button>
          {categories
            .filter((c) => c.id !== 'agregados')
            .map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-heading font-semibold transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.id
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-green-100'
                }`}
              >
                <span>{cat.emoji}</span>
                <span className="hidden sm:inline">{cat.name}</span>
                {categoryCount[cat.id] && (
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      activeCategory === cat.id
                        ? 'bg-white/20'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {categoryCount[cat.id]}
                  </span>
                )}
              </button>
            ))}
        </div>

        {/* Grid de productos */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-5xl mb-4">🔍</p>
              <p className="font-heading text-gray-500 text-lg">
                No encontramos productos con esa búsqueda
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('all')
                }}
                className="mt-4 px-6 py-2 bg-green-500 text-white rounded-full font-heading font-semibold text-sm hover:bg-green-600 transition-colors"
              >
                Ver todo el menú
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

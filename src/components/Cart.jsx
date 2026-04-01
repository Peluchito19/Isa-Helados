import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Trash2, MessageCircle } from 'lucide-react'
import useCartStore from '../store/cartStore'
import { formatPrice } from '../utils/formatPrice'
import { sendToWhatsApp } from '../utils/whatsapp'
import CartItem from './CartItem'

export default function Cart() {
  const { items, isOpen, closeCart, clearCart, getTotal } = useCartStore()
  const total = getTotal()

  const handleCheckout = () => {
    if (items.length === 0) return
    sendToWhatsApp(items, total)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-green-500" />
                <h2 className="font-display text-xl text-dark-green">Mi Pedido</h2>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-heading font-bold rounded-full">
                  {items.length}
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cerrar carrito"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <span className="text-6xl mb-4">🍦</span>
                  <p className="font-heading font-semibold text-gray-600 text-lg mb-2">
                    Tu carrito está vacío
                  </p>
                  <p className="font-body text-gray-400 text-sm">
                    ¡Agrega tus helados favoritos!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {items.map((item, i) => (
                      <motion.div
                        key={item.key}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <CartItem item={item} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-4 space-y-4">
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-lg text-dark-green">Total</span>
                  <span className="font-display text-2xl text-green-600">
                    {formatPrice(total)}
                  </span>
                </div>

                {/* Botones */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-green-500 hover:bg-green-600 text-white font-heading font-bold text-lg rounded-2xl transition-colors shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Pedir por WhatsApp
                </motion.button>

                <button
                  onClick={clearCart}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 text-sm font-heading rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

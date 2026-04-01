import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Search, ShoppingCart, MessageCircle, Smile } from 'lucide-react'

const steps = [
  {
    icon: Search,
    emoji: '🍦',
    title: 'Elige tus favoritos',
    description: 'Explora nuestro menú y elige entre helados, postres, bebidas y más.',
  },
  {
    icon: ShoppingCart,
    emoji: '🛒',
    title: 'Agrega al carrito',
    description: 'Personaliza tu pedido con sabores, toppings y la cantidad que quieras.',
  },
  {
    icon: MessageCircle,
    emoji: '📱',
    title: 'Pide por WhatsApp',
    description: 'Envía tu pedido directamente por WhatsApp con un solo clic.',
  },
  {
    icon: Smile,
    emoji: '😋',
    title: '¡Disfruta!',
    description: 'Retira en el local o recibe tu pedido y disfruta cada bocado.',
  },
]

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl text-dark-green mb-3">
            ¿Cómo Funciona?
          </h2>
          <p className="font-body text-gray-500 max-w-md mx-auto">
            Pedir es súper fácil, en 4 simples pasos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Línea conectora (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-green-200" />
              )}

              {/* Número */}
              <div className="relative inline-flex items-center justify-center w-24 h-24 bg-green-500 rounded-full mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <motion.span
                  className="text-4xl"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  {step.emoji}
                </motion.span>
                <span className="absolute -top-1 -right-1 w-7 h-7 bg-accent-yellow text-dark-green text-sm font-display rounded-full flex items-center justify-center shadow">
                  {i + 1}
                </span>
              </div>

              <h3 className="font-heading font-bold text-dark-green text-lg mb-2">
                {step.title}
              </h3>
              <p className="font-body text-gray-500 text-sm leading-relaxed max-w-[220px] mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

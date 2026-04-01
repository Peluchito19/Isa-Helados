import { motion } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'

export default function Hero() {
  const scrollToMenu = (e) => {
    e.preventDefault()
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '569XXXXXXXX'

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-dark-green via-green-800 to-green-600"
    >
      {/* Imágenes de productos flotantes en el fondo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Imagen grande a la derecha */}
        <motion.div
          className="absolute -right-10 top-1/2 -translate-y-1/2 w-72 sm:w-96 lg:w-[480px] opacity-20 sm:opacity-30"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img src="/images/wafelato.png" alt="" className="w-full h-full object-contain drop-shadow-2xl" />
        </motion.div>
        {/* Imagen pequeña arriba izquierda */}
        <motion.div
          className="absolute left-4 top-24 w-28 sm:w-36 opacity-20 sm:opacity-25"
          animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <img src="/images/frappuccino-dulce-leche.png" alt="" className="w-full h-full object-contain drop-shadow-xl" />
        </motion.div>
        {/* Imagen pequeña abajo izquierda */}
        <motion.div
          className="absolute left-8 bottom-24 w-24 sm:w-32 opacity-15 sm:opacity-20"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <img src="/images/copa-isa.png" alt="" className="w-full h-full object-contain drop-shadow-xl" />
        </motion.div>
        {/* Emojis decorativos */}
        <motion.div
          className="absolute top-16 right-[30%] text-4xl sm:text-5xl select-none opacity-40"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          🍦
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-[25%] text-3xl sm:text-4xl select-none opacity-30"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          ✨
        </motion.div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="font-display text-5xl sm:text-7xl md:text-8xl text-white mb-4 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Isa Helados
          </motion.h1>

          <motion.p
            className="font-heading text-xl sm:text-2xl md:text-3xl text-green-100 mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Endulzando tus momentos
          </motion.p>

          <motion.p
            className="font-body text-base sm:text-lg text-green-200/80 mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Helados artesanales y postres creativos hechos con ingredientes frescos y mucho amor 🍦
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="#menu"
              onClick={scrollToMenu}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-dark-green font-heading font-bold text-lg rounded-full hover:bg-green-50 hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              🍨 Ver Menú
            </a>
            <a
              href={`https://wa.me/${phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white font-heading font-bold text-lg rounded-full hover:bg-green-400 hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Flecha scroll */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-white/50" />
      </motion.div>
    </section>
  )
}

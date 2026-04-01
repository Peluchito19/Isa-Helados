import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl sm:text-4xl text-dark-green mb-4">
              Sobre Isa Helados
            </h2>
            <p className="font-body text-gray-600 leading-relaxed mb-4">
              Somos una heladería artesanal apasionada por crear momentos dulces e inolvidables.
              Combinamos ingredientes frescos con creatividad para ofrecerte productos únicos
              como nuestro famoso <strong>Wafelato</strong> y <strong>Taiyaki Artesanal</strong>.
            </p>
            <p className="font-body text-gray-600 leading-relaxed mb-6">
              Desde helados artesanales hasta frappuccinos, limonadas y café de especialidad,
              cada producto está pensado para endulzar tus momentos.
            </p>
            <p className="font-heading font-semibold text-green-600 text-lg">
              Hecho con ❤️ y mucha creatividad
            </p>
          </motion.div>

          {/* Collage de imágenes */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="col-span-2 rounded-2xl overflow-hidden aspect-video">
              <img
                src="/images/wafelato.png"
                alt="Wafelato Isa Helados"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square">
              <img
                src="/images/copa-isa.png"
                alt="Copa Isa"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square">
              <img
                src="/images/frappuccino-dulce-leche.png"
                alt="Frappuccino"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

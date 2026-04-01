import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, IceCream } from 'lucide-react'
import useCartStore from '../store/cartStore'
import { isStoreOpen } from '../utils/schedule'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#productos', label: 'Productos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const openCart = useCartStore((s) => s.openCart)
  const itemCount = useCartStore((s) => s.getItemCount())
  const storeOpen = isStoreOpen()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-green/95 backdrop-blur-md shadow-lg' : 'bg-dark-green'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <IceCream className="w-8 h-8 text-green-400 group-hover:rotate-12 transition-transform" />
            <span className="font-display text-xl md:text-2xl text-white">
              Isa Helados
            </span>
          </a>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-4 py-2 text-white/80 hover:text-white font-heading text-sm font-medium transition-colors group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-green-400 group-hover:w-3/4 transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Acciones */}
          <div className="flex items-center gap-3">
            {/* Estado abierto/cerrado */}
            <span
              className={`hidden sm:flex items-center gap-1.5 text-xs font-heading font-semibold px-3 py-1 rounded-full ${
                storeOpen
                  ? 'bg-green-500/20 text-green-300'
                  : 'bg-red-500/20 text-red-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  storeOpen ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`}
              />
              {storeOpen ? 'Abierto' : 'Cerrado'}
            </span>

            {/* Botón carrito */}
            <button
              onClick={openCart}
              className="relative p-2 text-white hover:text-green-300 transition-colors"
              aria-label="Abrir carrito de compras"
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-accent-pink text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            {/* Pedir ahora */}
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, '#menu')}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-heading font-semibold text-sm rounded-full transition-colors"
            >
              Pedir Ahora
            </a>

            {/* Hamburguesa */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white"
              aria-label="Abrir menú"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-green border-t border-white/10"
          >
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg font-heading text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#menu"
                onClick={(e) => handleNavClick(e, '#menu')}
                className="block text-center mt-3 px-4 py-3 bg-green-500 hover:bg-green-600 text-white font-heading font-semibold text-sm rounded-full transition-colors"
              >
                Pedir Ahora
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoryGrid from './components/CategoryGrid'
import FeaturedProducts from './components/FeaturedProducts'
import ProductGrid from './components/ProductGrid'
import HowItWorks from './components/HowItWorks'
import About from './components/About'
import Testimonials from './components/Testimonials'
import InstagramFeed from './components/InstagramFeed'
import QRMenu from './components/QRMenu'
import Footer from './components/Footer'
import Cart from './components/Cart'
import WhatsAppButton from './components/WhatsAppButton'
import { ToastProvider } from './components/Toast'

export default function App() {
  const [, setSelectedCategory] = useState('all')

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId)
    // Scroll al menú
    const menuSection = document.querySelector('#menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <ToastProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <CategoryGrid onSelectCategory={handleSelectCategory} />
          <FeaturedProducts />
          <ProductGrid />
          <HowItWorks />
          <About />
          <Testimonials />
          <InstagramFeed />
          <QRMenu />
        </main>
        <Footer />
        <Cart />
        <WhatsAppButton />
      </div>
    </ToastProvider>
  )
}

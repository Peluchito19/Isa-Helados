# 🍦 Isa Helados - Landing Page

Landing page profesional para **Isa Helados**, heladería artesanal con helados, postres creativos y bebidas refrescantes.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🛠️ Stack Tecnológico

- **React 18** + **Vite** – Framework y bundler
- **Tailwind CSS** – Estilos utilitarios
- **Framer Motion** – Animaciones fluidas
- **Zustand** – Estado del carrito (persistido en localStorage)
- **Lucide React** – Iconos
- **react-intersection-observer** – Animaciones al scroll

## 📂 Estructura del Proyecto

```
src/
├── components/         # Componentes de la landing
│   ├── Header.jsx      # Navbar con carrito y estado abierto/cerrado
│   ├── Hero.jsx        # Sección principal con CTAs
│   ├── CategoryGrid.jsx # Grid de categorías
│   ├── ProductCard.jsx  # Card de producto individual
│   ├── ProductGrid.jsx  # Menú completo con búsqueda y filtros
│   ├── FeaturedProducts.jsx # Productos estrella
│   ├── Cart.jsx         # Sidebar del carrito
│   ├── CartItem.jsx     # Item dentro del carrito
│   ├── HowItWorks.jsx   # Sección "Cómo funciona"
│   ├── About.jsx        # Sección "Sobre nosotros"
│   ├── Testimonials.jsx # Carrusel de testimonios
│   ├── InstagramFeed.jsx # Galería estilo Instagram
│   ├── WhatsAppButton.jsx # Botón flotante WhatsApp
│   ├── QRMenu.jsx       # Generador de QR del menú
│   ├── Toast.jsx        # Sistema de notificaciones
│   └── Footer.jsx       # Pie de página
├── data/
│   └── products.js      # Catálogo completo de productos
├── store/
│   └── cartStore.js     # Store de Zustand (carrito)
├── utils/
│   ├── formatPrice.js   # Formato de precios CLP
│   ├── whatsapp.js      # Envío de pedido por WhatsApp
│   └── schedule.js      # Verificación de horario
├── App.jsx              # Componente raíz
├── main.jsx             # Entry point
└── index.css            # Estilos globales + Tailwind
```

## ⚙️ Configuración

### Variables de entorno

Crea un archivo `.env` en la raíz:

```env
VITE_WHATSAPP_NUMBER=569XXXXXXXX
VITE_INSTAGRAM_USER=isa_helados_
```

Reemplaza `569XXXXXXXX` con el número real de WhatsApp.

### Horarios

Edita los horarios en `src/data/products.js` → objeto `schedule`.

### Productos

El catálogo completo está en `src/data/products.js`. Incluye:
- Waffles & Taiyaki
- Frappuccinos
- Bebidas con Helado
- Limonadas
- Helados Artesanales
- Helados Soft
- Conos Especiales
- Postres y Copas
- Café de Especialidad
- Frutales
- Café Nescafé
- Agregados

## 🎨 Características

- ✅ Diseño responsive (mobile-first)
- ✅ Carrito de compras con persistencia en localStorage
- ✅ Checkout directo por WhatsApp
- ✅ Búsqueda y filtros por categoría
- ✅ Animaciones fluidas con Framer Motion
- ✅ Estado "Abierto/Cerrado" automático según horario
- ✅ Código QR del menú descargable
- ✅ Galería estilo Instagram
- ✅ Carrusel de testimonios
- ✅ Botón flotante WhatsApp
- ✅ SEO optimizado con meta tags

## 🌐 Deploy en Vercel

```bash
npm run build
# Sube la carpeta dist/ a Vercel
# O conecta el repositorio de GitHub
```

## 📄 Licencia

© Isa Helados. Todos los derechos reservados.

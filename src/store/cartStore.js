import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      // Abrir/cerrar carrito
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      // Agregar producto al carrito
      addItem: (product, quantity = 1, selectedFlavors = [], selectedAddons = []) => {
        set((state) => {
          const itemKey = `${product.id}-${selectedFlavors.sort().join(',')}-${selectedAddons.map(a => a.id).sort().join(',')}`
          const existingIndex = state.items.findIndex((item) => item.key === itemKey)

          if (existingIndex > -1) {
            const newItems = [...state.items]
            newItems[existingIndex].quantity += quantity
            return { items: newItems }
          }

          const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon.price, 0)

          return {
            items: [
              ...state.items,
              {
                key: itemKey,
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity,
                selectedFlavors,
                selectedAddons,
                addonsTotal,
              },
            ],
          }
        })
      },

      // Eliminar producto del carrito
      removeItem: (key) => {
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        }))
      },

      // Actualizar cantidad
      updateQuantity: (key, quantity) => {
        if (quantity < 1) {
          get().removeItem(key)
          return
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity } : item
          ),
        }))
      },

      // Vaciar carrito
      clearCart: () => set({ items: [] }),

      // Obtener total
      getTotal: () => {
        return get().items.reduce(
          (sum, item) => sum + (item.price + item.addonsTotal) * item.quantity,
          0
        )
      },

      // Obtener cantidad total de items
      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'isa-helados-cart',
    }
  )
)

export default useCartStore

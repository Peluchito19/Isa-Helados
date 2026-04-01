import { Minus, Plus, Trash2 } from 'lucide-react'
import useCartStore from '../store/cartStore'
import { formatPrice } from '../utils/formatPrice'

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCartStore()
  const itemTotal = (item.price + (item.addonsTotal || 0)) * item.quantity

  return (
    <div className="flex gap-3 p-3 bg-gray-50 rounded-xl">
      {/* Imagen */}
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-heading font-bold text-dark-green text-sm truncate">
          {item.name}
        </h4>
        {item.selectedFlavors?.length > 0 && (
          <p className="text-xs text-gray-400 truncate">
            {item.selectedFlavors.join(', ')}
          </p>
        )}
        {item.selectedAddons?.length > 0 && (
          <p className="text-xs text-gray-400 truncate">
            + {item.selectedAddons.map((a) => a.name).join(', ')}
          </p>
        )}
        <p className="font-heading font-semibold text-green-600 text-sm mt-1">
          {formatPrice(itemTotal)}
        </p>
      </div>

      {/* Controles */}
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => removeItem(item.key)}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          aria-label={`Eliminar ${item.name}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 bg-white rounded-full px-1">
          <button
            onClick={() => updateQuantity(item.key, item.quantity - 1)}
            className="p-1 text-gray-400 hover:text-green-500 transition-colors"
            aria-label="Disminuir cantidad"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-sm font-heading font-bold text-dark-green w-5 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.key, item.quantity + 1)}
            className="p-1 text-gray-400 hover:text-green-500 transition-colors"
            aria-label="Aumentar cantidad"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

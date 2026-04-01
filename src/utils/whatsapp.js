// Envía el pedido del carrito por WhatsApp
export const sendToWhatsApp = (cart, total) => {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '569XXXXXXXX'
  const date = new Date().toLocaleDateString('es-CL')
  const time = new Date().toLocaleTimeString('es-CL', {
    hour: '2-digit',
    minute: '2-digit',
  })

  let message = `🍦 *Isa Helados - Mi Pedido*\n`
  message += `📅 ${date} ${time}\n\n`
  message += `*MI PEDIDO:*\n\n`

  cart.forEach((item) => {
    message += `🍨 ${item.name}\n`
    if (item.selectedFlavors?.length > 0) {
      message += `   Sabores: ${item.selectedFlavors.join(', ')}\n`
    }
    if (item.selectedAddons?.length > 0) {
      message += `   Extras: ${item.selectedAddons.map((a) => a.name).join(', ')}\n`
    }
    message += `   Cantidad: ${item.quantity}\n`
    const itemTotal = (item.price + (item.addonsTotal || 0)) * item.quantity
    message += `   $${itemTotal.toLocaleString('es-CL')}\n\n`
  })

  message += `*TOTAL: $${total.toLocaleString('es-CL')}*\n\n`
  message += `📍 ¿Retiro en local o delivery?\n`
  message += `💳 ¿Medio de pago?`

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}

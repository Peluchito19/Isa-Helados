import { schedule } from '../data/products'

// Verifica si el local está abierto según el horario
export const isStoreOpen = () => {
  const now = new Date()
  const days = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
  const today = days[now.getDay()]
  const currentSchedule = schedule[today]

  if (!currentSchedule) return false

  const [openH, openM] = currentSchedule.open.split(':').map(Number)
  const [closeH, closeM] = currentSchedule.close.split(':').map(Number)
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const openMinutes = openH * 60 + openM
  const closeMinutes = closeH * 60 + closeM

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes
}

// Obtiene horario del día actual
export const getTodaySchedule = () => {
  const days = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
  const today = days[new Date().getDay()]
  return schedule[today]
}

import type { Sugerencia, CategoriaSugerencia } from '../types'

const nombres = [
  'Daniela Ortega Cuevas',
  'Maximiliano Peña Loera',
  'Andrea Solís Gallegos',
  'Federico Ibarra Cano',
  'Paulina Méndez Rocha',
  'Iker Castañeda Núñez',
  'Renata Bocanegra Lira',
  'Damián Soriano Esquer',
  'Camila Velázquez Pinto',
  'Saúl Aldana Barrios',
  'Valentina Olmos Reyes',
  'Bruno Carmona Tinoco',
  'Ximena Larios Bañuelos',
  'Pablo Manríquez Tovar',
  'Itzel Aragón Domínguez',
  'Gerardo Arellano Cortés',
  'Romina Velasco Tena',
  'Cristóbal Hinojosa Páez',
  'Aurora Tinajero Ríos',
  'Salvador Galindo Ulloa',
  'Mariela Padilla Vargas',
  'Néstor Bañuelos Cárdenas',
  'Tania Serrano Olguín',
  'Felipe Rincón Madrigal',
  'Liliana Trujillo Báez',
]

const sugerenciasTexto = [
  'Sería útil un canal de WhatsApp directo para soporte de productos refrigerados.',
  'Agregar fechas de caducidad más visibles en el empaque secundario.',
  'Permitir agendar visitas técnicas desde la página web.',
  'Incluir guía de uso impresa en español dentro del estuche.',
  'Mejorar el sello de seguridad en frascos de gotas.',
  'Habilitar pago con transferencia SPEI sin intermediarios.',
  'Ampliar horarios del centro de atención los sábados.',
  'Crear un programa de fidelidad para farmacias aliadas.',
  'Estandarizar tiempos de respuesta a quejas a un máximo de 48 horas.',
  'Diseñar un blíster reciclable con menos plástico.',
  'Ofrecer seguimiento por SMS del estado de la queja.',
  'Capacitar al personal de atención sobre interacciones farmacológicas.',
  'Incorporar opción de muestra gratuita para nuevos productos.',
  'Que las cremas tengan dosificador para evitar contaminación.',
  'Agregar tipografía más grande en etiquetas para adultos mayores.',
  'Ofrecer opción de empaque sin cartón para reducir residuos.',
  'Notificar por correo cuando un lote presente desviaciones.',
  'Incluir QR con video tutorial de administración del producto.',
  'Permitir exportar reportes en CSV desde el portal del cliente.',
  'Habilitar recordatorios automáticos para tomar el medicamento.',
  'Adicionar más rutas de distribución en zona norte.',
  'Mejorar el diseño del frasco para evitar derrames.',
  'Crear sección de preguntas frecuentes en el sitio.',
  'Reducir el tiempo de respuesta de cotizaciones a 24h.',
  'Sumar un programa de devolución de empaques vacíos.',
]

const categorias: CategoriaSugerencia[] = [
  'Servicio',
  'Producto',
  'Atención',
  'Empaque',
  'Distribución',
]

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function buildFecha(i: number): string {
  const start = new Date(2025, 9, 1).getTime()
  const end = new Date(2026, 3, 28).getTime()
  const t = start + (i / 25) * (end - start)
  const d = new Date(t)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    9 + (i % 8),
  )}:${pad((i * 11) % 60)}:00`
}

export const mockSugerencias: Sugerencia[] = Array.from({ length: 25 }, (_, idx) => {
  const i = idx + 1
  return {
    id: i + 4, // arranca en 5 para verse "natural"
    nombre: nombres[idx % nombres.length],
    fechaIngreso: buildFecha(idx),
    sugerencia: sugerenciasTexto[idx % sugerenciasTexto.length],
    categoria: categorias[idx % categorias.length],
    documentoUrl: `/mock/sugerencias/${i + 4}.pdf`,
  }
})

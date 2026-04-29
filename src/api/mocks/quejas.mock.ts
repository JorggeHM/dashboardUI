import type { Queja, FormaFarmaceutica, EstatusQueja, Dictamen } from '../types'

const nombres = [
  'Candelario Ramírez Rivera',
  'Humberto Garza Ponce',
  'Imelda Luna Flores',
  'María Fernanda Cortés',
  'Roberto Estrada Vázquez',
  'Sofía Beltrán Núñez',
  'Joaquín Treviño Salas',
  'Patricia Mendoza Olvera',
  'Alejandro Cervantes Reyes',
  'Verónica Aguilar Méndez',
  'Iván Salgado Domínguez',
  'Carmen Lozano Bautista',
  'Eduardo Quintero Paz',
  'Norma Galván Reyes',
  'Sergio Pacheco Ortega',
  'Adriana Carrillo Tovar',
  'Mauricio Allende Vargas',
  'Beatriz Moreno Lara',
  'Octavio Camarena Solís',
  'Lourdes Espinoza Castro',
  'Francisco Pineda Romo',
  'Gabriela Andrade Cerda',
  'Hugo Madrigal Tapia',
  'Renata Villarreal Ibarra',
  'Tomás Acevedo Méndez',
  'Cecilia Bermúdez Pulido',
  'Jorge Murillo Saucedo',
  'Mónica Robles Cavazos',
  'Ricardo Téllez Aguirre',
  'Susana Báez Hinojosa',
]

const motivos = [
  'Comprimido de Estradiol 12.5 mg llegó dañado',
  'Estradiol 12.5 mg vienen fraccionados',
  'No se logra contactar al Responsable Sanitario',
  'Tapa del frasco mal puesta y no cierra correctamente',
  'Sello de seguridad violado al recibir el envío',
  'Inconsistencia en lote vs. fecha de caducidad',
  'Producto entregado con etiquetado incorrecto',
  'Cantidad faltante respecto a la guía de remisión',
  'Olor anormal al abrir el blíster',
  'Cápsulas pegadas entre sí',
  'Crema con separación de fases',
  'Demora superior a 72h en respuesta de soporte',
  'Empaque secundario abierto al recibir',
  'Producto con coloración irregular',
]

const formas: FormaFarmaceutica[] = [
  'Cápsulas',
  'Comprimidos',
  'Cremas',
  'Gotas sublinguales',
  'Tabletas sublinguales',
  'Jarabe',
]

const estatus: EstatusQueja[] = ['PENDIENTE', 'EN_PROCESO', 'RESUELTO']

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function buildFecha(i: number): string {
  // Distribuye fechas a lo largo de 2025-2026
  const start = new Date(2025, 7, 1).getTime()
  const end = new Date(2026, 3, 28).getTime()
  const t = start + (i / 30) * (end - start)
  const d = new Date(t)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    8 + (i % 9),
  )}:${pad((i * 7) % 60)}:00`
}

export const mockQuejas: Queja[] = Array.from({ length: 30 }, (_, idx) => {
  const i = idx + 1
  const dictamen: Dictamen = i % 5 === 0 ? 'NO_PROCEDE' : 'PROCEDE'
  const est: EstatusQueja = i <= 24 ? 'RESUELTO' : estatus[(i - 25) % 3]
  return {
    id: i + 9, // empieza en 10 para parecerse al ejemplo de la captura
    nombreMedico: nombres[idx % nombres.length],
    fechaIngreso: buildFecha(idx),
    estatus: est,
    dictamen,
    formaFarmaceutica: formas[idx % formas.length],
    motivo: motivos[idx % motivos.length],
    documentoUrl: `/mock/quejas/${i + 9}.pdf`,
  }
})

import type { User } from '../types'

export const mockUsers: User[] = [
  {
    id: 'u-001',
    nombre: 'Mariana Esquivel Cordero',
    email: 'mariana.esquivel@bioh.mx',
    rol: 'Responsable Sanitario',
    avatarUrl:
      'https://api.dicebear.com/7.x/initials/svg?seed=Mariana%20Esquivel&backgroundColor=0071B3&textColor=ffffff',
  },
  {
    id: 'u-002',
    nombre: 'Rodrigo Llamas Peña',
    email: 'rodrigo.llamas@bioh.mx',
    rol: 'Coordinador de Farmacovigilancia',
    avatarUrl:
      'https://api.dicebear.com/7.x/initials/svg?seed=Rodrigo%20Llamas&backgroundColor=05B89B&textColor=ffffff',
  },
  {
    id: 'u-003',
    nombre: 'Daniela Vázquez Soto',
    email: 'daniela.vazquez@bioh.mx',
    rol: 'Analista de Quejas',
    avatarUrl:
      'https://api.dicebear.com/7.x/initials/svg?seed=Daniela%20Vazquez&backgroundColor=F26424&textColor=ffffff',
  },
  {
    id: 'u-004',
    nombre: 'Esteban Ramírez Padilla',
    email: 'esteban.ramirez@bioh.mx',
    rol: 'Director de Calidad',
    avatarUrl:
      'https://api.dicebear.com/7.x/initials/svg?seed=Esteban%20Ramirez&backgroundColor=2F92C8&textColor=ffffff',
  },
  {
    id: 'u-005',
    nombre: 'Lucía Hernández Quintero',
    email: 'lucia.hernandez@bioh.mx',
    rol: 'Especialista en Atención al Cliente',
    avatarUrl:
      'https://api.dicebear.com/7.x/initials/svg?seed=Lucia%20Hernandez&backgroundColor=8AD0BF&textColor=ffffff',
  },
]

export function pickRandomUser(): User {
  return mockUsers[Math.floor(Math.random() * mockUsers.length)]
}

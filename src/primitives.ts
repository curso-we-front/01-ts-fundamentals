// Tarea 1: Declara todas las variables con tipo explícito

export const username: string = '' // TODO: pon tu nombre
export const age: number = 0 // TODO
export const isActive: boolean = false // TODO
export const scores: number[] = [] // TODO
export const tags: readonly string[] = [] // TODO: no se puede hacer push()
export const status: 'active' | 'inactive' | 'pending' = 'active' // TODO

/**
 * Devuelve una descripción del usuario.
 * Ejemplo: describeUser("Ana", 32, "active") → "Ana (32) — active"
 */
export function describeUser(
  name: string,
  age: number,
  status: 'active' | 'inactive' | 'pending'
): string {
  // TODO
  return ''
}

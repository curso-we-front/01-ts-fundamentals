// Tarea 3: Enum de roles y función de permisos

// TODO: define el enum Role con: Admin, Editor, Author, Reader
export enum Role {
  // ...
}

/**
 * Devuelve true si el rol puede publicar artículos.
 * Admin y Editor pueden, Author y Reader no.
 */
export function canPublish(role: Role): boolean {
  // TODO
  return false
}

import { Article } from './types'

// Tarea 4: Diferencias entre type e interface

// 1. Declaration merging: extiende Article añadiendo views
//    (declara la interfaz Article de nuevo con el campo extra)
// TODO

// 2. Union type: un artículo normal O un borrador con campos extra
export type ArticleOrDraft = unknown // TODO

// 3. Intersection type: Article combinado con estadísticas
export type ArticleWithStats = unknown // TODO

// Funciones de validación (para que el compilador compruebe tus tipos):
export function printStats(article: ArticleWithStats): void {
  // Aquí el compilador debe dejarte acceder a article.views y article.likes
  // sin errores, además de todos los campos de Article
  throw new Error('Not implemented')
}

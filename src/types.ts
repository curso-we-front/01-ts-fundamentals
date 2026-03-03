// Tarea 2: Define los tipos del dominio del blog

export interface Article {
  id: number
  title: string
  content: string
  author: string
  published: boolean
  createdAt: Date
  tags?: string[]
}

export type ArticleStatus = 'draft' | 'published' | 'archived'

// TODO: usa Omit<> para excluir id y createdAt
export type CreateArticleInput = unknown // reemplaza unknown

// TODO: todos los campos opcionales excepto id (que no existe en updates)
// Pista: Partial<Omit<...>>
export type UpdateArticleInput = unknown // reemplaza unknown

// Función de ejemplo para que el compilador valide tus tipos:
export function createArticle(input: CreateArticleInput): Article {
  // No implementes el cuerpo, solo comprueba que compila
  throw new Error('Not implemented')
}

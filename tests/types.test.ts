import { Article, CreateArticleInput, UpdateArticleInput } from '../src/types'

// Estos tests son principalmente de COMPILACIÓN.
// Si el fichero compila sin errores, los tipos están bien definidos.

describe('CreateArticleInput', () => {
  test('acepta un objeto sin id ni createdAt', () => {
    const input: CreateArticleInput = {
      title: 'Hola',
      content: 'Contenido del artículo de prueba',
      author: 'Ana',
      published: false,
    }
    expect(input.title).toBe('Hola')
  })

  test('no acepta id (error de compilación si lo descomento)', () => {
    // Si descomentas esto, el compilador debe lanzar error:
    // const input: CreateArticleInput = { id: 1, title: 'x', ... }
    expect(true).toBe(true)
  })
})

describe('UpdateArticleInput', () => {
  test('acepta un objeto con solo algunos campos', () => {
    const update: UpdateArticleInput = {
      title: 'Nuevo título',
    }
    expect(update.title).toBe('Nuevo título')
  })

  test('acepta un objeto vacío (todos opcionales)', () => {
    const update: UpdateArticleInput = {}
    expect(update).toEqual({})
  })
})

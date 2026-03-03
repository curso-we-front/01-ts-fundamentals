# 01 — TypeScript: Fundamentos

## Objetivo

Entender el sistema de tipos de TypeScript: por qué existe, qué problemas resuelve y cómo usarlo en situaciones cotidianas.

## Contexto

No usamos Node ni ningún framework todavía. Todo el trabajo es en ficheros `.ts` que ejecutamos con `ts-node`. El objetivo es que el compilador sea tu aliado, no un obstáculo.

## Tareas

### Tarea 1 — Tipos primitivos y arrays (`src/primitives.ts`)
Declara y exporta las siguientes variables **con tipo explícito** (no dejes que TS lo infiera):
- `username`: string con tu nombre
- `age`: number
- `isActive`: boolean
- `scores`: array de números
- `tags`: array de strings readonly (no se puede mutar)
- `status`: un tipo union `"active" | "inactive" | "pending"`

Después implementa la función:
```ts
function describeUser(name: string, age: number, status: "active" | "inactive" | "pending"): string
// devuelve: "Ana (32) — active"
```

### Tarea 2 — Interfaces y tipos (`src/types.ts`)
Define los siguientes tipos:

```ts
interface Article {
  id: number
  title: string
  content: string
  author: string
  published: boolean
  createdAt: Date
  tags?: string[]        // opcional
}

type ArticleStatus = "draft" | "published" | "archived"

// Versión de Article sin id ni createdAt (para crear uno nuevo)
type CreateArticleInput = // usa Omit<>

// Versión donde todos los campos son opcionales (para actualizaciones parciales)
type UpdateArticleInput = // usa Partial<> + Omit<>
```

### Tarea 3 — Enums (`src/enums.ts`)
Define un enum `Role` con valores `Admin`, `Editor`, `Author`, `Reader`.  
Implementa la función:
```ts
function canPublish(role: Role): boolean
// Admin y Editor pueden publicar, el resto no
```

### Tarea 4 — Type vs Interface (`src/typeVsInterface.ts`)
Demuestra las diferencias clave:
- Extiende la interfaz `Article` añadiendo un campo `views: number` (declaration merging)
- Crea un tipo `ArticleOrDraft` que sea la union de `Article` y `{ isDraft: true; tempTitle: string }`
- Crea un intersection type `ArticleWithStats` que combine `Article` con `{ views: number; likes: number }`

## Estructura esperada

```
01-ts-fundamentals/
├── src/
│   ├── primitives.ts
│   ├── types.ts
│   ├── enums.ts
│   └── typeVsInterface.ts
├── tests/
│   ├── primitives.test.ts
│   ├── types.test.ts
│   └── enums.test.ts
├── tsconfig.json
└── package.json
```

## Cómo empezar

```bash
npm install
npm test          # jest + ts-jest
npm run typecheck # tsc --noEmit (sin compilar, solo verifica tipos)
```

## Criterios de evaluación

- [ ] No hay ningún `any` en el código
- [ ] `CreateArticleInput` y `UpdateArticleInput` usan utility types (no se redefinen manualmente)
- [ ] El compilador lanza error si intentas pasar un `Role.Reader` a `canPublish` y usas el resultado para publicar
- [ ] Los tests pasan

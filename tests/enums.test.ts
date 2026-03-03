import { Role, canPublish } from '../src/enums'

describe('canPublish', () => {
  test('Admin puede publicar', () => {
    expect(canPublish(Role.Admin)).toBe(true)
  })

  test('Editor puede publicar', () => {
    expect(canPublish(Role.Editor)).toBe(true)
  })

  test('Author no puede publicar', () => {
    expect(canPublish(Role.Author)).toBe(false)
  })

  test('Reader no puede publicar', () => {
    expect(canPublish(Role.Reader)).toBe(false)
  })
})

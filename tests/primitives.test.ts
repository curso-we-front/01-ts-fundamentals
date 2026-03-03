import { describeUser } from '../src/primitives'

describe('describeUser', () => {
  test('formatea correctamente', () => {
    expect(describeUser('Ana', 32, 'active')).toBe('Ana (32) — active')
  })

  test('funciona con otros estados', () => {
    expect(describeUser('Carlos', 25, 'inactive')).toBe('Carlos (25) — inactive')
    expect(describeUser('María', 40, 'pending')).toBe('María (40) — pending')
  })
})

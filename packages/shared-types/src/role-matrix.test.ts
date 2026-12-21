import { describe, expect, it } from 'vitest'
import { menusForRole, roleAllows } from './role-matrix'

describe('ROUTING menu ceiling', () => {
  it('Admin may view and edit routing', () => {
    expect(roleAllows('ADMIN', 'ROUTING', 'can_view')).toBe(true)
    expect(roleAllows('ADMIN', 'ROUTING', 'can_edit')).toBe(true)
    expect(roleAllows('ADMIN', 'ROUTING', 'can_export')).toBe(false)
    expect(roleAllows('ADMIN', 'ROUTING', 'can_create')).toBe(false)
    expect(roleAllows('ADMIN', 'ROUTING', 'can_approve')).toBe(false)
  })

  it('Super Admin holds it so it can grant it', () => {
    expect(roleAllows('SUPER_ADMIN', 'ROUTING', 'can_edit')).toBe(true)
  })

  it('no other role may hold it', () => {
    for (const role of ['BANKER', 'OPERATOR', 'AUDITOR', 'MERCHANT', 'AGENT'] as const) {
      expect(menusForRole(role)).not.toContain('ROUTING')
      expect(roleAllows(role, 'ROUTING', 'can_view')).toBe(false)
    }
  })
})

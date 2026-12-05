import { beforeEach, describe, expect, it } from 'vitest'
import { resetRoleState, useRole } from '../useRole'

function goTo(path: string) {
  window.history.replaceState(null, '', path)
  resetRoleState()
}

describe('useRole', () => {
  beforeEach(() => goTo('/'))

  it('arranca en Fullstack por defecto', () => {
    expect(useRole().role.value).toBe('fullstack')
  })

  it('lee el perfil desde ?perfil=data', () => {
    goTo('/?perfil=data')
    expect(useRole().role.value).toBe('data')
  })

  it('ignora valores desconocidos en la URL', () => {
    goTo('/?perfil=gamer')
    expect(useRole().role.value).toBe('fullstack')
  })

  it('al cambiar de perfil actualiza la URL para poder compartirla', () => {
    const { setRole, role } = useRole()

    setRole('data')
    expect(role.value).toBe('data')
    expect(window.location.search).toBe('?perfil=data')

    setRole('fullstack')
    expect(window.location.search).toBe('')
  })
})

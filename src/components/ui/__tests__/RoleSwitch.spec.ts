import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import RoleSwitch from '../RoleSwitch.vue'
import { resetRoleState, useRole } from '@/composables/useRole'

describe('RoleSwitch', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/')
    resetRoleState()
  })

  it('muestra los nombres largos y marca Fullstack como activo', () => {
    const wrapper = mount(RoleSwitch, { props: { label: 'Elige un perfil' } })
    const buttons = wrapper.findAll('button')

    expect(buttons.map((b) => b.text())).toEqual([
      'Fullstack Developer',
      'Data & Analytics Engineer',
    ])
    expect(buttons[0]?.attributes('aria-pressed')).toBe('true')
    expect(buttons[1]?.attributes('aria-pressed')).toBe('false')
  })

  it('usa nombres cortos en tamaño sm', () => {
    const wrapper = mount(RoleSwitch, { props: { label: 'Perfil', size: 'sm' } })
    expect(wrapper.findAll('button').map((b) => b.text())).toEqual([
      'Fullstack',
      'Data & Analytics',
    ])
  })

  it('cambia el perfil compartido al hacer clic', async () => {
    const wrapper = mount(RoleSwitch, { props: { label: 'Elige un perfil' } })
    await wrapper.findAll('button')[1]?.trigger('click')

    expect(useRole().role.value).toBe('data')
    expect(wrapper.findAll('button')[1]?.attributes('aria-pressed')).toBe('true')
  })
})

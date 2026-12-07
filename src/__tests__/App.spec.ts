import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'
import { resetRoleState } from '@/composables/useRole'
import { resetThemeState } from '@/composables/useTheme'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState(null, '', '/')
    resetRoleState()
    resetThemeState()
  })

  it('muestra todas las secciones con el contenido del CV', () => {
    const wrapper = mount(App)
    const text = wrapper.text()

    expect(wrapper.get('h1').text()).toBe('Milagros Ailen Toyos')
    for (const id of ['sobre-mi', 'experiencia', 'destacados', 'skills', 'contacto']) {
      expect(wrapper.find(`#${id}`).exists()).toBe(true)
    }
    expect(text).toContain('Web3D')
    expect(text).toContain('WaveBI')
  })

  it('el toggle de perfil cambia el "Sobre mí" y las skills', async () => {
    const wrapper = mount(App)
    expect(wrapper.get('#sobre-mi').text()).toContain('Desarrolladora Fullstack')

    const dataButton = wrapper
      .findAll('button')
      .find((b) => b.text() === 'Data & Analytics Engineer')
    await dataButton?.trigger('click')
    await new Promise((resolve) => setTimeout(resolve, 300)) // espera la transición

    expect(wrapper.get('#sobre-mi').text()).toContain('Ingeniera de datos')
    expect(wrapper.get('#skills').text()).toContain('Arquitectura Medallion')
  })

  it('el botón de tema activa el modo oscuro', async () => {
    const wrapper = mount(App)
    await wrapper.get('button[aria-label="Activar modo oscuro"]').trigger('click')

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(wrapper.find('button[aria-label="Activar modo claro"]').exists()).toBe(true)
  })
})

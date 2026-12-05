import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MascotReveal from '../MascotReveal.vue'

describe('MascotReveal', () => {
  it('es un botón accesible que arranca mostrando la gatita', () => {
    const wrapper = mount(MascotReveal)
    const button = wrapper.get('button')

    expect(button.attributes('aria-label')).toBe('Ver mi personaje')
    expect(button.attributes('aria-pressed')).toBe('false')
    expect(button.classes()).not.toContain('is-on')
  })

  it('al tocarla se transforma en mi personaje y vuelve con otro toque', async () => {
    const wrapper = mount(MascotReveal)
    const button = wrapper.get('button')

    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.classes()).toContain('is-on')

    await button.trigger('click')
    expect(button.attributes('aria-pressed')).toBe('false')
  })

  it('la variante plain no muestra burbuja ni stickers', () => {
    const wrapper = mount(MascotReveal, { props: { variant: 'plain' } })
    expect(wrapper.find('.mascot__bubble').exists()).toBe(false)
    expect(wrapper.find('img').exists()).toBe(true)
  })
})

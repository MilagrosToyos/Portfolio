import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MascotReveal from '../MascotReveal.vue'

describe('MascotReveal', () => {
  it('es un botón accesible que arranca mostrando las cobayas', () => {
    const wrapper = mount(MascotReveal)
    const button = wrapper.get('button')

    expect(button.attributes('aria-label')).toBe('Ver mi personaje')
    expect(button.attributes('aria-pressed')).toBe('false')
    expect(button.classes()).not.toContain('is-on')
    expect(wrapper.find('.mascot__pets img').exists()).toBe(true)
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

  it('en la tarjeta del inicio, mi personaje saluda con un globito', () => {
    const wrapper = mount(MascotReveal)
    expect(wrapper.get('.mascot__hello').text()).toBe('¡Hola! Soy Mimit')
  })

  it('la variante plain no muestra stickers ni globito', () => {
    const wrapper = mount(MascotReveal, { props: { variant: 'plain' } })
    expect(wrapper.find('.mascot__chip').exists()).toBe(false)
    expect(wrapper.find('.mascot__hello').exists()).toBe(false)
    expect(wrapper.find('.mascot__me img').exists()).toBe(true)
  })
})

import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LOCALE_STORAGE_KEY, resetLocaleState, useLocale } from '../useLocale'

function setBrowserLanguages(languages: string[]) {
  Object.defineProperty(window.navigator, 'languages', { value: languages, configurable: true })
  Object.defineProperty(window.navigator, 'language', { value: languages[0], configurable: true })
}

describe('useLocale', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState(null, '', '/')
    resetLocaleState()
  })

  afterEach(() => setBrowserLanguages(['es-AR', 'es']))

  it('arranca en español si el navegador está en español', () => {
    expect(useLocale().locale.value).toBe('es')
    expect(document.documentElement.lang).toBe('es')
  })

  it('arranca en inglés si el navegador prefiere inglés', () => {
    setBrowserLanguages(['en-US', 'es'])
    expect(useLocale().locale.value).toBe('en')
  })

  it('con un navegador en otro idioma (sin español) muestra inglés', () => {
    setBrowserLanguages(['pt-BR', 'fr'])
    expect(useLocale().locale.value).toBe('en')
  })

  it('el parámetro ?lang= de la URL gana sobre todo lo demás', () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, 'es')
    window.history.replaceState(null, '', '/?lang=en')
    expect(useLocale().locale.value).toBe('en')
  })

  it('recuerda el idioma elegido antes que el del navegador', () => {
    setBrowserLanguages(['en-US'])
    localStorage.setItem(LOCALE_STORAGE_KEY, 'es')
    expect(useLocale().locale.value).toBe('es')
  })

  it('al cambiar de idioma actualiza la página, la URL y lo guarda', () => {
    const { setLocale, locale } = useLocale()

    setLocale('en')
    expect(locale.value).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(window.location.search).toBe('?lang=en')
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en')

    setLocale('es')
    expect(document.documentElement.lang).toBe('es')
    expect(window.location.search).toBe('')
  })

  it('convive con el parámetro de perfil en la URL', () => {
    window.history.replaceState(null, '', '/?perfil=data')
    useLocale().setLocale('en')
    expect(window.location.search).toBe('?perfil=data&lang=en')
  })
})

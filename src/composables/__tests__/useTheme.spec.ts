import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY, resetThemeState, useTheme } from '../useTheme'

function mockSystemDark(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn<(query: string) => Partial<MediaQueryList>>((query) => ({
      matches,
      media: query,
      addEventListener: vi.fn<MediaQueryList['addEventListener']>(),
      removeEventListener: vi.fn<MediaQueryList['removeEventListener']>(),
    })),
  )
}

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
    resetThemeState()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('arranca en claro si no hay elección guardada ni preferencia del sistema', () => {
    const { theme } = useTheme()
    expect(theme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('respeta la preferencia oscura del sistema', () => {
    mockSystemDark(true)
    const { isDark } = useTheme()
    expect(isDark.value).toBe(true)
  })

  it('la elección guardada gana sobre la del sistema', () => {
    mockSystemDark(true)
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    expect(useTheme().theme.value).toBe('light')
  })

  it('al alternar aplica el tema en <html> y lo recuerda', () => {
    const { toggleTheme, theme } = useTheme()
    toggleTheme()
    expect(theme.value).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('comparte el mismo estado entre usos', () => {
    useTheme().setTheme('dark')
    expect(useTheme().isDark.value).toBe(true)
  })
})

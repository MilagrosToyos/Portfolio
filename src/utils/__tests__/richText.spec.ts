import { describe, expect, it } from 'vitest'
import { parseBold } from '../richText'

describe('parseBold', () => {
  it('devuelve un solo segmento normal si no hay marcas', () => {
    expect(parseBold('Hola mundo')).toEqual([{ text: 'Hola mundo', bold: false }])
  })

  it('separa texto normal y en negrita', () => {
    expect(parseBold('Desarrollo de **APIs REST** e **integraciones**.')).toEqual([
      { text: 'Desarrollo de ', bold: false },
      { text: 'APIs REST', bold: true },
      { text: ' e ', bold: false },
      { text: 'integraciones', bold: true },
      { text: '.', bold: false },
    ])
  })

  it('soporta negrita al principio y al final', () => {
    expect(parseBold('**Vue** y **TypeScript**')).toEqual([
      { text: 'Vue', bold: true },
      { text: ' y ', bold: false },
      { text: 'TypeScript', bold: true },
    ])
  })

  it('deja como texto normal un ** sin cerrar', () => {
    expect(parseBold('esto **no cierra')).toEqual([{ text: 'esto **no cierra', bold: false }])
  })
})

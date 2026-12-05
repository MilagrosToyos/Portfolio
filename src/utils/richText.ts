export interface TextSegment {
  text: string
  bold: boolean
}

/**
 * Divide un texto con marcas **así** en segmentos normales y en negrita.
 * Un `**` sin cerrar se deja como texto normal.
 */
export function parseBold(input: string): TextSegment[] {
  const segments: TextSegment[] = []
  const pattern = /\*\*(.+?)\*\*/g
  let last = 0

  for (const match of input.matchAll(pattern)) {
    const start = match.index
    if (start > last) segments.push({ text: input.slice(last, start), bold: false })
    segments.push({ text: match[1] ?? '', bold: true })
    last = start + match[0].length
  }

  if (last < input.length) segments.push({ text: input.slice(last), bold: false })
  return segments
}

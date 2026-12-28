import { describe, expect, it } from 'vitest'
import { AMARELO, TINTA, VERDE_ANTIGO, contraste, corNoEscuro, sobreACor } from './cor'
import { CORES, DEFAULT_SETTINGS, migrarCor } from './storage'

describe('cores da identidade', () => {
  it('todas as cores oferecidas ficam legíveis no round e no descanso', () => {
    for (const c of CORES) {
      expect(contraste(c, sobreACor(c)), c).toBeGreaterThanOrEqual(4.5)
      expect(contraste(TINTA, corNoEscuro(c)), c).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('quem nunca personalizou passa do verde antigo para o amarelo', () => {
    expect(migrarCor({ ...DEFAULT_SETTINGS, accent: VERDE_ANTIGO }).accent).toBe(AMARELO)
  })

  it('academia que personalizou continua com a cor dela', () => {
    expect(migrarCor({ ...DEFAULT_SETTINGS, accent: VERDE_ANTIGO, academy: 'Minha Academia' }).accent).toBe(VERDE_ANTIGO)
    expect(migrarCor({ ...DEFAULT_SETTINGS, accent: VERDE_ANTIGO, logoData: 'data:image/png;base64,x' }).accent).toBe(VERDE_ANTIGO)
    expect(migrarCor({ ...DEFAULT_SETTINGS, accent: '#1d63c4' }).accent).toBe('#1d63c4')
  })

  it('verde escolhido depois da mudança não é trocado', () => {
    expect(migrarCor({ ...DEFAULT_SETTINGS, accent: VERDE_ANTIGO, visual: 2 }).accent).toBe(VERDE_ANTIGO)
  })
})

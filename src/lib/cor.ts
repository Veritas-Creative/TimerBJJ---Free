// Cores da identidade: a partir da cor escolhida pela academia, decide o que fica legível por cima.

export const AMARELO = '#ffd21f'
export const VERDE_ANTIGO = '#11804a' // cor padrão até 12/2026
export const TINTA = '#15130a'
export const BRANCO = '#ffffff'

function luminancia(hex: string): number {
  const canal = (i: number) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5)
}

export function contraste(a: string, b: string): number {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

/** Texto que se lê em cima da cor da academia. */
export const sobreACor = (cor: string) => (contraste(cor, TINTA) >= contraste(cor, BRANCO) ? TINTA : BRANCO)

/** A cor da academia em cima do preto; se não der leitura, usa branco. */
export const corNoEscuro = (cor: string) => (contraste(cor, TINTA) >= 4.5 ? cor : BRANCO)

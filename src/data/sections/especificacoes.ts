/**
 * Dados da seção "Tabela técnica" (biblioteca B2, fase: oferta).
 *
 * Para quando a oferta se distingue por número, não por foto: medidas, faixas de
 * pressão, potências, bitolas. 3 a 5 colunas e 4 a 10 linhas — acima disso a
 * tabela deixa de ser argumento de venda e passa a ser catálogo, que é PDF.
 *
 * `cells` de cada linha precisa ter exactamente o mesmo tamanho de `columns`.
 */
import type { IconName } from '@data/icons'

export interface SpecRow {
  id: string
  cells: readonly string[]
  /**
   * Linha destacada (a mais vendida, a mais pedida). No máximo uma por tabela.
   * Informe sempre (true/false): com `as const`, campo ausente sai do tipo.
   */
  highlight: boolean
}

export const specs = {
  eyebrow: 'Consulte modelos Parker',
  title: 'Secadores CDAS HL por vazão e conexão',
  /** Trecho do título em azul. */
  titleHighlight: 'por vazão e conexão',
  text: 'Pressão de 4 a 16\u00a0bar\u00a0g. Ponto de orvalho de -40\u00a0°C de série; -70\u00a0°C e -20\u00a0°C como opção. Classe ISO\u00a08573-1 2:2:2 no modelo de série, com pré e pós-filtro OIL-X.',
  columns: ['Modelo', 'Conexão', 'Vazão (m³/h)'],
  rows: [
    { id: 'cdas-hl-050', cells: ['CDAS HL 050', '1/2"', '55'], highlight: false },
    { id: 'cdas-hl-055', cells: ['CDAS HL 055', '1/2"', '70'], highlight: false },
    { id: 'cdas-hl-060', cells: ['CDAS HL 060', '1/2"', '90'], highlight: false },
    { id: 'cdas-hl-065', cells: ['CDAS HL 065', '1/2"', '110'], highlight: false },
    { id: 'cdas-hl-070', cells: ['CDAS HL 070', '3/4"', '150'], highlight: false },
    { id: 'cdas-hl-075', cells: ['CDAS HL 075', '1"', '185'], highlight: false },
    { id: 'cdas-hl-080', cells: ['CDAS HL 080', '1"', '220'], highlight: false },
    { id: 'cdas-hl-085', cells: ['CDAS HL 085', '1 1/2"', '300'], highlight: false },
  ],
  /** Rodapé da tabela: onde vai o que não cabe em célula. */
  note: 'Vazões para operação a 7\u00a0bar\u00a0g, com referência a 20\u00a0°C. Outras condições sob consulta.',
  /** Ícone do rodapé. */
  noteIcon: 'info' satisfies IconName,
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  columns: readonly string[]
  rows: readonly SpecRow[]
  note: string
  noteIcon: IconName
}

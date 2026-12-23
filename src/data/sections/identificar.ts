/**
 * Dados da seção "Painel de apoio" (biblioteca B2, fase: apoio).
 *
 * Painel navy com 6 dados que o visitante pode enviar sem ter a especificação em
 * mãos. São 6 exatos: é o que deixa o painel da altura da tabela ao lado, e a lista
 * fecha em 2 colunas no tablet.
 */
import type { IconName } from '@data/icons'

export interface SupportItem {
  icon: IconName
  label: string
  hint: string
}

export const supportPanel = {
  eyebrow: 'Suporte à especificação',
  title: 'Quais dados enviar para a cotação?',
  text: 'Envie os parâmetros da aplicação ou o modelo do secador atual. A seleção técnica parte desses dados.',
  microcopy: 'Atendimento B2B para especificação e reposição.',
  items: [
    { icon: 'arrow-right', label: 'Vazão', hint: 'máxima, em m³/h ou cfm' },
    { icon: 'gauge', label: 'Pressão', hint: 'mínima de operação, em bar\u00a0g' },
    { icon: 'thermometer', label: 'Temperatura', hint: 'máxima do ar na entrada' },
    { icon: 'droplet', label: 'Ponto de orvalho', hint: 'o que o processo exige' },
    { icon: 'sun', label: 'Temperatura ambiente', hint: 'máxima, no verão' },
    { icon: 'barcode', label: 'Secador atual', hint: 'modelo ou código' },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  microcopy: string
  items: readonly [SupportItem, SupportItem, SupportItem, SupportItem, SupportItem, SupportItem]
}

/**
 * Dados da seção "Aplicações" (biblioteca B2, fase: prova).
 *
 * 4 cards com foto larga (20:11) e cabeçalho centrado. O card inteiro é o CTA.
 */
import type { Photo } from '@data/types'

import app1 from '@assets/aplicacoes/aplicacao-1.png'
import app2 from '@assets/aplicacoes/aplicacao-2.png'
import app3 from '@assets/aplicacoes/aplicacao-3.png'
import app4 from '@assets/aplicacoes/aplicacao-4.png'

export interface Application {
  id: string
  label: string
  description: string
  photo: Photo
}

export const applications = {
  eyebrow: 'Seleção para seu processo',
  title: 'O ar comprimido seco é fundamental em diversos processos',
  /** Trecho do título em azul. */
  titleHighlight: 'ar comprimido seco',
  text: 'O ponto de orvalho muda conforme o uso: da rede geral da fábrica ao ar que toca o produto.',
  items: [
    {
      id: 'rede-geral',
      label: 'Rede geral da fábrica',
      description: 'Refrigeração com ponto de orvalho de 3 a 10\u00a0°C atende muitos usos.',
      photo: {
        src: app1,
        alt: 'Secadores por refrigeração Parker StarlettePlus-E e PoleStar Smart',
      },
    },
    {
      id: 'alimento-farmaco',
      label: 'Contato com alimento e\u00a0fármaco',
      description: 'Adsorção para ar que toca o produto ou a embalagem.',
      photo: { src: app2, alt: 'Linha de seleção de maçãs com ventosas pneumáticas' },
    },
    {
      id: 'instrumentos',
      label: 'Instrumentos e usos\u00a0críticos',
      description: 'Ar sem água líquida para instrumentação e controle.',
      photo: { src: app3, alt: 'Secadores por adsorção Parker KA-MT para ponto de uso' },
    },
    {
      id: 'tubulacao-externa',
      label: 'Tubulação externa',
      description: 'Ponto de orvalho baixo onde o frio condensa água na linha.',
      photo: { src: app4, alt: 'Secadores por adsorção Parker PNEUDRI MX e CDAS HL' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly [Application, Application, Application, Application]
}

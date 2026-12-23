/**
 * Dados da seção "Diferenciais" (biblioteca B2, fase: autoridade).
 *
 * Texto e foto em curva, com os 5 diferenciais em uma faixa abaixo. São 5 exatos: a faixa tem 5 colunas.
 */
import type { IconName } from '@data/icons'
import type { Photo } from '@data/types'

import cenario from '@assets/diferenciais/cenario.jpg'
import pessoa from '@assets/diferenciais/pessoa.png'

export interface Reason {
  icon: IconName
  title: string
  description: string
}

export const why = {
  eyebrow: 'Por que a PROFILTRO',
  titleLines: ['Umidade no ar vira', 'água na sua rede.'],
  text: 'O ar que entra no sistema contém vapor de água. Quando esfria na tubulação, esse vapor vira água líquida. O secador retira a umidade antes que ela chegue ao processo.',
  scene: { src: cenario, alt: 'Bancada de aço em área industrial com tubulação' },
  /** No lugar da pessoa recortada (sem foto de equipe no material): produtos, com sombra e reflexo próprios. */
  person: {
    src: pessoa,
    alt: 'Secadores Parker CDAS HL, por adsorção, e PoleStar Smart, por refrigeração',
  },
  reasons: [
    {
      icon: 'clock',
      title: 'Experiência acumulada',
      description: '41 anos de experiência na seleção de soluções.',
    },
    {
      icon: 'sliders',
      title: 'Seleção pelo orvalho',
      description: 'Refrigeração ou adsorção conforme o processo pede.',
    },
    {
      icon: 'bolt',
      title: 'Baixa perda de carga',
      description: 'StarlettePlus-E com perda média de 1,45\u00a0psi.',
    },
    {
      icon: 'check',
      title: 'Testado na fábrica',
      description: 'Ponto de orvalho e vazamento testados em cada SPS.',
    },
    {
      icon: 'layers',
      title: 'Ar classificado',
      description: 'CDAS HL com classe ISO\u00a08573-1 2:2:2 com OIL-X.',
    },
  ],
} as const satisfies {
  eyebrow: string
  titleLines: readonly string[]
  text: string
  scene: Photo
  person: Photo
  reasons: readonly [Reason, Reason, Reason, Reason, Reason]
}

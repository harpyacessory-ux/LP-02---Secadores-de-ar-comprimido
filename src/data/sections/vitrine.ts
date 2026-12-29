/**
 * Dados da seção "Vitrine de produtos" (biblioteca B2, fase: oferta).
 *
 * Fotos recortadas rente ao produto, com fundo transparente: o cartão ajusta cada uma pela base.
 * O primeiro grupo vira o cabeçalho da grade; os seguintes, um cartão azul antes dos seus produtos.
 */
import type { ImageMetadata } from 'astro'
import type { Photo } from '@data/types'

import videoCapa from '@assets/vitrine/polestar-smart-e.jpg'
import videoPoleStar from '@assets/vitrine/polestar-smart-e.mp4'
import produto1 from '@assets/vitrine/produto-1.png'
import produto2 from '@assets/vitrine/produto-2.png'
import produto3 from '@assets/vitrine/produto-3.png'
import produto4 from '@assets/vitrine/produto-4.png'
import produto5 from '@assets/vitrine/produto-5.png'
import produto6 from '@assets/vitrine/produto-6.png'
import produto7 from '@assets/vitrine/produto-7.png'

/** Linha de produtos, que corresponde a um grupo de anúncio. */
export interface ShowcaseGroup {
  id: string
  label: string
  /** Frase curta sob o nome do grupo. */
  text: string
  /** Âncora do grupo, para sitelinks e URL final por grupo de anúncio. */
  anchor: string
}

/** Vídeo ao lado do título: sem som, em repetição, com controles. */
export interface ShowcaseVideo {
  src: string
  poster: ImageMetadata
  /** Descrição para leitor de tela. */
  label: string
}

export interface ShowcaseItem {
  id: string
  /** id de um grupo de `groups`. */
  group: string
  /** Vai para o campo "Interesse" do formulário. */
  title: string
  /** O mesmo título, quebrado como aparece no cartão: uma ou duas linhas. */
  titleLines: readonly string[]
  /** 1 frase, 50–90 caracteres. */
  description: string
  photo: Photo
}

export const showcase = {
  eyebrow: 'Soluções Parker',
  title: 'Secadores Parker para ar comprimido',
  text: 'Três modelos por refrigeração e quatro por adsorção, para secar o ar conforme o ponto de orvalho que o seu processo exige.',
  video: {
    src: videoPoleStar,
    poster: videoCapa,
    label: 'Animação da Parker: como funciona o secador por refrigeração PoleStar Smart-E',
  },
  groups: [
    {
      id: 'refrigeracao',
      label: 'Secadores por refrigeração',
      text: 'Controle de umidade por refrigeração.',
      anchor: 'refrigeracao',
    },
    {
      id: 'adsorcao',
      label: 'Secadores por adsorção',
      text: 'Secagem para requisitos de ponto de orvalho.',
      anchor: 'adsorcao',
    },
  ],
  items: [
    {
      id: 'sps',
      group: 'refrigeracao',
      title: 'StarlettePlus-E (SPS)',
      titleLines: ['StarlettePlus-E', '(SPS)'],
      description: 'Refrigeração com ponto de orvalho de +3\u00a0°C e baixa perda de carga.',
      photo: { src: produto1, alt: 'Secador por refrigeração Parker StarlettePlus-E' },
    },
    {
      id: 'pse',
      group: 'refrigeracao',
      title: 'PoleStar Smart-E (PSE)',
      titleLines: ['PoleStar Smart-E', '(PSE)'],
      description: 'Secagem por refrigeração com controle da umidade da rede.',
      photo: { src: produto2, alt: 'Secador por refrigeração Parker PoleStar Smart' },
    },
    {
      id: 'drd',
      group: 'refrigeracao',
      title: 'DRD',
      titleLines: ['DRD'],
      description: 'Massa fria, dreno duplo integrado e separador tipo Demister.',
      photo: { src: produto3, alt: 'Secador por refrigeração Parker, modelo DRD' },
    },
    {
      id: 'cdas-hl',
      group: 'adsorcao',
      title: 'CDAS HL',
      titleLines: ['CDAS HL'],
      description: 'Adsorção sem aquecimento, ponto de orvalho de -40\u00a0°C de série.',
      photo: { src: produto4, alt: 'Secadores por adsorção Parker CDAS HL' },
    },
    {
      id: 'ka-mt',
      group: 'adsorcao',
      title: 'KA-MT',
      titleLines: ['KA-MT'],
      description: 'Adsorção compacta para o ponto de uso, com pré e pós-filtro.',
      photo: { src: produto5, alt: 'Secadores por adsorção Parker KA-MT em dois tamanhos' },
    },
    {
      id: 'ofas-hl',
      group: 'adsorcao',
      title: 'OFAS HL',
      titleLines: ['OFAS HL'],
      description: 'Adsorção para ar seco com redução de óleo, conforme configuração.',
      photo: { src: produto6, alt: 'Secador por adsorção Parker OFAS HL' },
    },
    {
      id: 'pneudri-mx',
      group: 'adsorcao',
      title: 'PNEUDRI MX',
      titleLines: ['PNEUDRI MX'],
      description: 'Adsorção modular sem aquecimento, de -40\u00a0°C ou -70\u00a0°C.',
      photo: { src: produto7, alt: 'Secador por adsorção modular Parker PNEUDRI MX' },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  video: ShowcaseVideo
  groups: readonly ShowcaseGroup[]
  items: readonly ShowcaseItem[]
}

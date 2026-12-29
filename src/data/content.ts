/**
 * COPY DA ESTRUTURA FIXA.
 *
 * Só o que aparece em Header, Hero, Cotação e Footer — as quatro peças presentes
 * em toda LP do padrão. O copy das seções do meio vive em
 * `src/data/sections/<slug>.ts`, um arquivo por seção escolhida da biblioteca.
 *
 * Transcrito da ficha de execução (`docs/FICHA-LP.md`), campo `conteudo`. O conteúdo
 * que vem no template é o exemplo de referência, com imagens placeholder.
 */
import type { IconName } from './icons'
import type { Photo } from './types'

import heroBg from '@assets/heroBg.jpg'
import heroProdutos from '@assets/heroProdutos.png'

/* ------------------------------------------------------------------ tipos */

export interface HeroPoint {
  icon: IconName
  line1: string
  line2: string
}

export interface TrustItem {
  icon: IconName
  label: string
}

export interface Need {
  id: string
  icon: IconName
  line1: string
  line2: string
  /** Opção do campo "Interesse" do formulário. */
  interesse: string
}

/* ----------------------------------------------------------- vocabulário */

/** Vocabulário fixo de CTA (PROMPT-PADRAO-LP, item 8). Não variar. */
export const cta = {
  primary: 'Solicite sua cotação',
  primaryShort: 'Cotação',
  /** Texto pedido no briefing (hero, item 7), no lugar de "Identifique seu produto". */
  secondary: 'Enviar dados da aplicação',
} as const

/* ------------------------------------------------------------------ header */

export const header = {
  tagline: 'Secagem de ar comprimido',
} as const

/* -------------------------------------------------------------------- hero */

/** Quebras do H1 a partir de tablet; no celular o texto corre livre. */
const titleLines = ['Secador de ar comprimido', 'Parker por refrigeração', 'e adsorção'] as const

/** Mesmo topo da LP 01 (docs/BRIEFING.md, "Topo da página"), com os textos do briefing da LP 02. */
export const hero = {
  eyebrow: 'Tratamento de ar comprimido em Jundiaí, SP',
  title: titleLines.join(' '),
  titleLines,
  /** Trecho do H1 em azul. */
  titleHighlight: 'ar comprimido',
  /** Espaço fixo e \u2060 (junta sem espaço) impedem que o nome de um modelo quebre no meio. */
  text: 'StarlettePlus-\u2060E, PoleStar\u00a0Smart-\u2060E, DRD, CDAS\u00a0HL, KA-\u2060MT, OFAS\u00a0HL e PNEUDRI\u00a0MX, com seleção pelo ponto de orvalho da sua operação.',
  audience: { icon: 'factory', label: 'Atendimento B2B para indústrias' },
  /** Selo sobre a foto: segunda parte em destaque. */
  tag: ['Soluções', 'Parker'],
  banner: { src: heroBg, alt: 'Tubulação de ar comprimido em ambiente industrial' },
  products: {
    src: heroProdutos,
    alt: 'Linha Parker de tratamento de ar e gases, com os secadores CDAS HL, PoleStar Smart e StarlettePlus',
  },
  points: [
    { icon: 'clock', line1: '41 anos de', line2: 'experiência acumulada' },
    { icon: 'layers', line1: 'Refrigeração e', line2: 'adsorção Parker' },
    { icon: 'pin', line1: 'Atendimento em', line2: 'todo o estado de SP' },
  ],
  /** Cada cartão leva à cotação com o campo "Interesse" já preenchido. */
  needs: {
    title: 'O que você precisa resolver?',
    items: [
      {
        id: 'rede',
        icon: 'droplet',
        line1: 'Umidade na',
        line2: 'rede da fábrica',
        interesse: 'Secadores por refrigeração',
      },
      {
        id: 'contato',
        icon: 'box',
        line1: 'Ar em contato',
        line2: 'com o produto',
        interesse: 'Secadores por adsorção',
      },
      {
        id: 'instrumentos',
        icon: 'gauge',
        line1: 'Ar seco para',
        line2: 'instrumentos',
        interesse: 'Secadores por adsorção',
      },
      {
        id: 'externa',
        icon: 'snowflake',
        line1: 'Tubulação',
        line2: 'externa no frio',
        interesse: 'Secadores por adsorção',
      },
      {
        id: 'substituicao',
        icon: 'refresh',
        line1: 'Substituir o',
        line2: 'secador atual',
        interesse: 'Substituição do secador atual',
      },
    ],
  },
} as const satisfies {
  eyebrow: string
  title: string
  titleLines: readonly string[]
  titleHighlight: string
  text: string
  audience: TrustItem
  tag: readonly [string, string]
  banner: Photo
  products: Photo
  points: readonly [HeroPoint, HeroPoint, HeroPoint]
  needs: { title: string; items: readonly [Need, Need, Need, Need, Need] }
}

/* ----------------------------------------------------------------- cotação */

export const quote = {
  eyebrow: 'Solicite sua cotação',
  title: 'Informe os dados da aplicação e solicite uma cotação técnica.',
  text: 'Atendimento B2B para especificação e reposição conforme a necessidade, em todo o estado de São Paulo.',
  trust: [
    { icon: 'sliders-wide', label: 'Seleção técnica' },
    { icon: 'factory-chimney', label: 'Atendimento B2B' },
    { icon: 'pin', label: 'Atendimento em todo o estado de SP' },
  ],
  /** Nota de LGPD exibida abaixo do formulário. */
  lgpd: `Seus dados são usados apenas para responder à sua solicitação de cotação, conforme a LGPD.`,
} as const satisfies {
  eyebrow: string
  title: string
  text: string
  trust: readonly [TrustItem, TrustItem, TrustItem]
  lgpd: string
}

/* ------------------------------------------------------------------ footer */

export const footer = {
  credit: { label: 'B2 Marketing Industrial', url: 'https://b2marketingindustrial.com.br' },
} as const

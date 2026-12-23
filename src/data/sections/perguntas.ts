/**
 * Dados da seção "Perguntas frequentes" (biblioteca B2, fase: autoridade).
 *
 * 4 a 8 perguntas. Servem para derrubar a última objeção antes do formulário, não
 * para explicar o produto — isso é trabalho das seções de oferta. Se a resposta
 * passar de 3 linhas, a objeção é grande demais para um acordeão e merece seção.
 *
 * As perguntas são as que o comercial realmente ouve, na palavra do cliente.
 */
export interface Question {
  id: string
  question: string
  answer: string
}

export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Dúvidas antes de pedir a cotação',
  /** Trecho do título em azul. */
  titleHighlight: 'pedir a cotação',
  text: 'O que considerar para escolher e dimensionar um secador de ar comprimido.',
  items: [
    {
      id: 'refrigeracao-ou-adsorcao',
      question: 'Refrigeração ou adsorção?',
      answer:
        'A escolha depende do ponto de orvalho e das condições de operação. Envie vazão, pressão e temperatura para a avaliação técnica.',
    },
    {
      id: 'prazo',
      question: 'Qual o prazo de entrega?',
      answer: 'Consulte disponibilidade e configuração com a equipe.',
    },
    {
      id: 'ponto-de-orvalho',
      question: 'Que ponto de orvalho eu preciso?',
      answer:
        'De +3 a +10\u00a0°C atende muitos usos industriais. Para contato com alimento ou fármaco, instrumentos ou tubulação externa no frio, a adsorção chega a -40\u00a0°C ou -70\u00a0°C.',
    },
    {
      id: 'dimensionar',
      question: 'Como dimensionar o secador?',
      answer:
        'Pela vazão máxima, pela pressão mínima de entrada, pelas temperaturas máximas de entrada e ambiente (verão) e pelo ponto de orvalho exigido.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  titleHighlight: string
  text: string
  items: readonly Question[]
}

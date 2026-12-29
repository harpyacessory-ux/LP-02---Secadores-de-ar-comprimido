# Registro da LP — PROFILTRO, secadores de ar comprimido (LP 02)

Este arquivo registra de onde veio cada coisa e onde a página se afasta do padrão, para o projeto ser retomado sem a conversa que o originou. O briefing do cliente e os originais ficam fora do repositório, que é público.

## Origem

| Campo               | Valor                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Ficha de execução   | `docs/FICHA-LP.md`, de 23/12/2026, validada por `npm run ficha`                                         |
| Material do cliente | Briefing organizado da LP 02 (21/12/2026) e pacote de imagens, fora do git                              |
| Layout              | O mesmo da LP 01 (Filtração e drenos), a pedido do responsável: estrutura igual, conteúdo novo          |
| Padrão              | B2 LP Starter 2.8.0. O briefing cita a 2.9.0, que não existe no starter                                 |
| Fora desta execução | Grupo Gerador de nitrogênio (LP 03) e as demais LPs                                                     |
| Publicação          | Vercel, projeto `lp-02-profiltro`; branch `wp-build` gerada pelo GitHub Actions para o plugin WordPress |

## Campanha

| Campo                        | Valor                                                                                               |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| Campanha                     | 02 Secadores e geração de nitrogênio, grupos Refrigeração e Adsorção                                |
| Palavra-chave principal      | `secador ar comprimido`, na forma "secador de ar comprimido": no H1 e no título da aba              |
| Área atendida                | Estado de São Paulo: provas do topo, selo e texto da cotação e descrição para buscadores            |
| Âncoras dos grupos           | `#refrigeracao` e `#adsorcao`, na vitrine. O caminho `/secadores-ar-comprimido` abre a mesma página |
| Negativas e claims proibidos | `campaign` em `src/data/site.ts`; o `check:lp` falha se um claim proibido entrar na página          |

| Família                         | Bloco que responde                 | Situação   |
| ------------------------------- | ---------------------------------- | ---------- |
| produto, modelo, marca          | vitrine                            | coberta    |
| fornecedor, cotação e reposição | perguntas, selos e formulário      | coberta    |
| preço                           | nenhum: a página não fala de preço | **lacuna** |

## Decisões do responsável

- **SPS**, e não SPE, é a sigla do StarlettePlus-E: a página segue a campanha; o site do cliente usa SPE.
- **DRD** e **PoleStar Smart-E** são dois itens, embora as duas fotos mostrem a mesma máquina.
- **DRD** e **PNEUDRI MX** entram sem palavra-chave na campanha.

## Topo da página

Mesmo desenho da LP 01. O título e o subtítulo são os do briefing; o corpo do título é um pouco menor, porque a linha "Parker por refrigeração" encostava na curva da foto. "Atendimento exclusivo para indústrias", do briefing, virou "Atendimento B2B para indústrias": "exclusivo" está nos claims proibidos.

Em 29/12/2026 a foto dos produtos virou a da linha Parker enviada pelo responsável. Ela mostra também equipamentos fora desta página: o gerador de nitrogênio NITROSource, o secador de CO₂ e as torres Airtek.

Os cinco cards de "O que você precisa resolver?" saem das aplicações do briefing e deixam o grupo certo selecionado na cotação.

## Vitrine

Três secadores por refrigeração na primeira linha; o card azul da adsorção ocupa duas colunas, para os quatro secadores fecharem a grade. O título de um card pode ter uma ou duas linhas.

Ao lado do título entra, desde 29/12/2026, a animação da Parker sobre o PoleStar Smart-E, enviada pelo responsável: 3min35, sem som, em repetição, com controles. Só é baixada quando aparece na tela. As comparações que o vídeo faz são da Parker.

## Tabela e dados para a cotação

Retirados em 29/12/2026, a pedido do responsável. A tabela CDAS HL e o painel "Quais dados enviar" estão no histórico do git, no commit `132d7fa`. O padrão pede um bloco na fase de apoio: a dispensa está em `dispensas`, no `lp.manifest.json`, e o `check:lp` a mostra como aviso. As âncoras `#especificacoes` e `#identificar` deixaram de existir.

## Aplicações e perguntas

Os quatro textos e as quatro perguntas são os do briefing. O título das aplicações é o que o responsável pediu em 29/12/2026.

## Diferenciais

O título é a frase de autoridade do briefing. O parágrafo resume a explicação do site do cliente sobre umidade.

## Cotação e rodapé

Iguais aos da LP 01. Mudam as opções de "Interesse" e o exemplo do campo técnico. No WordPress, o formulário do plugin entra dentro do cartão branco: se ele trouxer fundo ou borda próprios, desligue no plugin.

## Emendas entre as seções

Cada seção termina com os cantos de baixo em curva, e a seguinte sobe por trás dela. Para criar outra: `seam-end` e um `z-index` maior na seção de cima; `seam-start` na de baixo. O raio é o `--spacing-seam`, em `src/styles/global.css`.

## Desvios do padrão

Os componentes redesenhados vêm da LP 01. Nenhum botão leva ao WhatsApp: todo CTA é link para `#cotacao`. O CTA secundário é "Enviar dados da aplicação".

### Chat e formulário na Vercel

Os dois shortcodes dependem do plugin de atendimento do WordPress. Na Vercel ele não roda, e o visitante veria o texto do shortcode. Por isso `src/pages/index.astro` escolhe pela variável `VERCEL`, que só existe na build da Vercel:

| Build                       | Chat, abaixo dos cards do topo    | Seção de cotação                               |
| --------------------------- | --------------------------------- | ---------------------------------------------- |
| Vercel                      | Nada                              | `provisorio/FormCotacao.astro` + `api/lead.js` |
| Qualquer outra (`wp-build`) | `[atendimento_chat id="default"]` | `[atendimento_form id="default-form"]`         |

Os valores dos shortcodes são os padrões do plugin: o briefing não informou outros.

## Imagens

| Arquivo em `src/assets`                  | Origem                                                                                                                |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `vitrine/produto-1` a `7.png`            | Pacote do cliente, recortadas rente e sem restos do fundo branco: SPS, PSE, DRD, CDAS HL, KA-MT, OFAS HL e PNEUDRI MX |
| `LOGO.png`                               | A mesma da LP 01, do catálogo em PDF do site da PROFILTRO                                                             |
| `heroBg.jpg`, `diferenciais/cenario.jpg` | **Ilustrativas:** os mesmos ambientes da LP 01; no topo, com a linha do piso mais alta                                |
| `heroProdutos.png`                       | Foto da linha Parker enviada pelo responsável em 29/12/2026, sem o fundo branco                                       |
| `vitrine/polestar-smart-e.mp4` e `.jpg`  | Animação da Parker enviada pelo responsável, reduzida para 854×480, e um quadro dela como capa                        |
| `diferenciais/pessoa.png`                | **Montagem:** CDAS HL e PoleStar Smart, com sombra e reflexo                                                          |
| `aplicacoes/aplicacao-1, 3, 4.png`       | **Montagem:** produtos do pacote sobre ambientes desfocados                                                           |
| `aplicacoes/aplicacao-2.png`             | Foto de seleção de maçãs do site da PROFILTRO, só recortada                                                           |
| `og.jpg`                                 | Imagem de compartilhamento, com a arte e o título do topo                                                             |

As montagens são ilustrativas: não mostram uma instalação da PROFILTRO, e o tamanho de um produto ao lado do outro não está em escala. Troque pelas fotos reais quando o cliente enviar.

## Conflitos com o padrão

| O que o material pedia                                   | O que entrou no lugar                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| CTA "Solicitar avaliação técnica" e "Enviar solicitação" | "Solicite sua cotação", o vocabulário do padrão                  |
| Formulário com campos definidos na página                | Shortcode no WordPress; na Vercel, o provisório com esses campos |
| Telefone, e-mail e WhatsApp no bloco do formulário       | Nada: não entram na página                                       |
| Navegação por âncoras                                    | Sem menu; as âncoras existem só para sitelinks                   |

## Pendências

| O que falta                                                                              | Quem resolve      |
| ---------------------------------------------------------------------------------------- | ----------------- |
| **Destino dos leads** (plugin no WordPress ou `LEAD_WEBHOOK_URL` na Vercel)              | agência           |
| Valores dos shortcodes de chat e formulário                                              | agência           |
| Domínio e URL final (`site.url` ainda é o endereço da Vercel)                            | cliente           |
| Medição: `PUBLIC_GTM_ID` na Vercel                                                       | agência           |
| Alinhar a sigla do StarlettePlus-E: SPS na campanha, SPE no site do cliente              | cliente e agência |
| Confirmar se DRD e PoleStar Smart-E são produtos diferentes e enviar foto própria do DRD | cliente           |
| Dados técnicos do OFAS HL e da linha de refrigeração                                     | cliente           |
| Documento de autorização de uso da marca Parker                                          | cliente           |
| Fotos reais de aplicação e de instalação, vetor da logo e CEP                            | cliente           |
| Pergunta sobre preço, família sem resposta na página                                     | cliente e agência |

## Estado da entrega

- [x] `check:lp`, lint, prettier, tipos e as duas builds passam em 29/12/2026
- [x] Padrão B2 versão `2.8.0`
- [ ] Destino dos leads configurado

`npm run ficha` e `npm run verify` usam a biblioteca `LP-STARTER-B2`, que não acompanha este repositório. Sem ela, rode as etapas do CI: `check:lp`, `lint`, `format:check` e `build`.

# LP 02 — Secadores de ar comprimido · PROFILTRO

Landing page dos grupos Refrigeração e Adsorção da campanha de Google Ads "02 Secadores e geração de nitrogênio", que roda no estado de São Paulo. Vende secadores de ar comprimido Parker: por refrigeração (StarlettePlus-E, PoleStar Smart-E e DRD) e por adsorção (CDAS HL, KA-MT, OFAS HL e PNEUDRI MX).

O layout é o mesmo da LP 01 (Filtração e drenos).

No ar: https://lp-02-profiltro.vercel.app

Segue o padrão B2 LP Starter 2.8.0 (Astro 7 e Tailwind 4). O que se afasta do padrão, a origem das imagens e as pendências estão em [docs/BRIEFING.md](docs/BRIEFING.md).

## Antes de ligar a campanha

**O formulário ainda não entrega leads.** Escolha um caminho:

- **WordPress:** publique a branch `wp-build` com o plugin B2 LP Publisher. O formulário passa a ser o do plugin de atendimento, e o chat aparece abaixo dos cards do topo.
- **Vercel:** crie a variável `LEAD_WEBHOOK_URL` com o endereço que recebe os leads (CRM, Make, n8n ou Zapier) e publique de novo.

Sem isso, quem envia o formulário vê um aviso de falha e um link para a página de contato da PROFILTRO.

## Variáveis na Vercel

| Variável           | Para que serve                                                                  |
| ------------------ | ------------------------------------------------------------------------------- |
| `LEAD_WEBHOOK_URL` | Endereço que recebe cada lead em JSON, com UTMs e `gclid`                       |
| `PUBLIC_GTM_ID`    | Contêiner do Google Tag Manager (`GTM-…`). Sem ela, nenhuma medição é carregada |

As duas exigem nova publicação para valer.

## Âncoras para sitelinks e URLs finais

| Destino              | Âncora            |
| -------------------- | ----------------- |
| Todas as soluções    | `#vitrine`        |
| Grupo Refrigeração   | `#refrigeracao`   |
| Grupo Adsorção       | `#adsorcao`       |
| Tabela CDAS HL       | `#especificacoes` |
| Dados para a cotação | `#identificar`    |
| Aplicações           | `#aplicacoes`     |
| Perguntas            | `#perguntas`      |
| Cotação              | `#cotacao`        |

O caminho planejado na campanha, `/secadores-ar-comprimido`, abre a mesma página.

## Medição

- `data-cta` identifica cada botão e card (`header-cta`, `hero-primary`, `hero-necessidade-rede`, `vitrine-sps`, `aplicacoes-rede-geral`…).
- `data-interesse` é o produto que o clique deixa selecionado no formulário.
- `lead_enviado` entra no `dataLayer` só depois que o servidor confirma a entrega. Use este evento como conversão.

## Onde mexer

| O quê                                       | Onde                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------- |
| Textos do topo, da cotação e dos botões     | `src/data/content.ts`                                                |
| Textos de cada seção                        | `src/data/sections/<seção>.ts`                                       |
| Marca, endereço, URL, campanha e shortcodes | `src/data/site.ts`                                                   |
| Imagens                                     | `src/assets/`                                                        |
| Cores e fonte                               | `src/styles/global.css`                                              |
| Formulário provisório (só na Vercel)        | `src/components/provisorio/` e `api/lead.js`                         |
| Ordem das seções                            | `src/pages/index.astro` e `lp.manifest.json`, que precisam coincidir |

`npm run compose` regrava `src/pages/index.astro` e `lp.manifest.json` e desfaz os ajustes desta LP. Guarde os dois antes de usar.

## Comandos

| Comando                | Faz                                                                             |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm ci`               | Instala as dependências (Node 22 ou mais novo)                                  |
| `npm run dev`          | Servidor local. Mostra os shortcodes como texto, porque não é a build da Vercel |
| `npm run check:lp`     | Confere as regras do padrão, a palavra-chave e os termos proibidos              |
| `npm run check`        | Confere os tipos                                                                |
| `npm run lint`         | ESLint                                                                          |
| `npm run format:check` | Prettier                                                                        |
| `npm run build`        | Gera `dist/` com os shortcodes                                                  |
| `npm run verify`       | Ficha, regras, lint, Prettier e build. Precisa da biblioteca `LP-STARTER-B2`    |

## Publicação

Cada push em `main` dispara duas saídas: a Vercel publica a página, e o GitHub Actions confere o padrão, roda o Lighthouse e atualiza a branch `wp-build` para o WordPress.

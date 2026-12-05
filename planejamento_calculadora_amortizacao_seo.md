# Planejamento Ágil de Implementação: Calculadora de Amortização (JAMstack + SSG + SEO + AdSense)

> **Documento de Especificação Técnica e Backlog Ágil para Execução por Agentes de IA**  
> **Documento Base:** [guia_de_planejamento_micro_web_app_para_renda_extra_com_an_ncios.md](file:///c:/Users/Weslley/Documents/Projetos/Renda%20extra/guia_de_planejamento_micro_web_app_para_renda_extra_com_an_ncios.md)  
> **Arquitetura:** Astro (SSG `output: 'static'`) + Preact Islands + Tailwind CSS + TypeScript Estrito + Vitest  
> **Hospedagem Alvo:** Cloudflare Pages (Custo R$ 0,00/mês, liberado para AdSense comercial)

---

## 0. Diretrizes Anti-Alucinação e Guardrails Globais (LEITURA OBRIGATÓRIA PARA A IA EXECUTORA)

Para evitar erros de implementação, incompatibilidades de pacotes ou alucinações, o modelo de IA responsável pela codificação **DEVE** seguir estritamente estas regras em todas as tarefas:

1. **Proibição de SSR ou Backend:** O projeto é **100% estático (SSG)** com processamento **100% Client-Side**. Nunca adicione adaptadores SSR (`@astrojs/node`, `@astrojs/vercel`, `@astrojs/cloudflare` em modo SSR) e nunca crie endpoints de servidor que dependam de runtime Node em produção. No `astro.config.mjs`, mantenha `output: 'static'`.
2. **Restrição Estrita de Dependências:**
   * **Permitidos:** `astro`, `@astrojs/tailwind`, `@astrojs/preact`, `@astrojs/sitemap`, `preact`, `tailwindcss`, `@tailwindcss/typography`, `typescript`, `vitest`.
   * **Proibidos:** Não instale bibliotecas pesadas de gráficos (`chart.js`, `recharts`, `apexcharts`), bibliotecas de UI (`mui`, `antd`, `bootstrap`), manipuladores de datas (`moment`, `date-fns`) ou bibliotecas de estado externas (`redux`, `zustand`). O gráfico será construído em **SVG nativo responsivo** em um componente Preact de ~80 linhas (zero dependências externas, carregamento instantâneo).
3. **Padrão de Nomenclatura e Caminhos:** Crie exatamente os arquivos nos caminhos especificados em cada Tarefa. Não altere nomes de propriedades das interfaces definidas em `src/lib/math/types.ts`.
4. **Regras de Matemática Financeira e Ponto Flutuante:**
   * Durante o loop de cálculo das parcelas, mantenha precisão de ponto flutuante padrão (`number` IEEE 754), arredondando os valores monetários de cada linha com `roundCurrency(val)` apenas ao registrar a parcela e atualizar o saldo devedor.
   * Na última parcela do financiamento (ou quando a amortização atingir o saldo devedor), ajuste a amortização para ser exatamente igual ao `saldoDevedor` residual, evitando saldo negativo ou resíduos de centavos (`R$ 0,01`).
5. **Prevenção Absoluta de CLS (Cumulative Layout Shift):**
   * Nenhum espaço de anúncio pode colapsar quando vazio. Todo componente de anúncio deve possuir classes `min-h-[...]` explícitas no HTML estático.
   * Use exclusivamente fontes nativas do sistema operacional (`font-sans` padrão do Tailwind) sem importar arquivos de fonte externos do Google Fonts.
6. **Regra de Validação Contínua:** Nenhuma tarefa ou história é considerada concluída (`Done`) sem que os comandos de verificação (`npm run test` e `npm run build`) retornem código de saída `0` (zero erros).
7. **Regra Obrigatória de Marcação de Checkboxes (`[x]`):** Sempre que qualquer elemento da implementação for concluído e verificado, a IA executora **DEVE** atualizar imediatamente este arquivo (`planejamento_calculadora_amortizacao_seo.md`), marcando com `[x]` os checkboxes correspondentes:
   * **Sub-itens, arquivos, funções e cenários de teste** implementados;
   * **Tarefas** completas;
   * **Critérios de Aceite** validados;
   * **Histórias de Usuário** completas (quando todas as suas tarefas e critérios estiverem `[x]`);
   * **Sprints** completas (quando todas as histórias e o entregável da sprint estiverem `[x]`).

---

## 1. Visão Geral da Estrutura de Diretórios Final

O projeto implementado seguirá exatamente esta árvore de arquivos:

```text
calculadora-amortizacao/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── ads.txt
├── src/
│   ├── components/
│   │   ├── ads/
│   │   │   └── AdSlot.astro
│   │   ├── calculator/
│   │   │   ├── CalculatorContainer.tsx
│   │   │   ├── InputForm.tsx
│   │   │   ├── ResultsSummary.tsx
│   │   │   ├── AmortizationChart.tsx
│   │   │   └── EvolutionTable.tsx
│   │   ├── common/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   ├── FaqAccordion.astro
│   │   │   └── CookieConsent.astro
│   │   └── seo/
│   │       ├── SeoMeta.astro
│   │       └── JsonLdSchema.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   ├── math/
│   │   │   ├── types.ts
│   │   │   ├── rates.ts
│   │   │   ├── sac.ts
│   │   │   ├── price.ts
│   │   │   ├── simulator.ts
│   │   │   └── __tests__/
│   │   │       └── simulator.test.ts
│   │   └── utils/
│   │       ├── formatters.ts
│   │       └── urlParams.ts
│   └── pages/
│       ├── index.astro
│       ├── tabela-sac-vs-price.astro
│       ├── amortizar-prazo-ou-parcela.astro
│       ├── amortizar-com-fgts.astro
│       ├── sobre.astro
│       ├── contato.astro
│       ├── termos-de-uso.astro
│       └── politica-de-privacidade.astro
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── vitest.config.ts
└── package.json
```

---

## 2. Painel Geral de Progresso (Sprints, Histórias, Tarefas e Testes)

- [x] **SPRINT 1: Fundação, Scaffolding SSG e Infraestrutura de SEO Base**
  - [x] História 1.1: Setup do Projeto Astro SSG, Tailwind CSS, Preact e Vitest
    - [x] Tarefa 1.1.1: Criar `package.json`, `tsconfig.json`, `astro.config.mjs`, `tailwind.config.mjs` e `vitest.config.ts`
    - [x] Tarefa 1.1.2: Criar arquivos públicos obrigatórios (`public/robots.txt`, `public/ads.txt`, `public/favicon.svg`)
    - [x] Critério de Aceite da História 1.1 (`npm install` sem erros)
  - [x] História 1.2: Componentes de SEO Técnico (`SeoMeta.astro` e `JsonLdSchema.astro`)
    - [x] Tarefa 1.2.1: Implementar `src/components/seo/SeoMeta.astro`
    - [x] Tarefa 1.2.2: Implementar `src/components/seo/JsonLdSchema.astro`
    - [x] Critério de Aceite da História 1.2
  - [x] História 1.3: Layout Base, Navegação e Slots de Anúncios Anti-CLS
    - [x] Tarefa 1.3.1: Implementar `src/components/ads/AdSlot.astro`
    - [x] Tarefa 1.3.2: Implementar `src/components/common/Header.astro` e `src/components/common/Footer.astro`
    - [x] Tarefa 1.3.3: Implementar `src/layouts/BaseLayout.astro`
    - [x] Critério de Aceite da Sprint 1 (`npm run build` gerando `dist/index.html` e `dist/sitemap-index.xml`)
- [x] **SPRINT 2: Motor Matemático Financeiro 100% Client-Side (Core Engine & TDD)**
  - [x] História 2.1: Contratos TypeScript, Conversão de Taxas e Utilitários de Formatação
    - [x] Tarefa 2.1.1: Criar `src/lib/math/types.ts` (Contrato Imutável)
    - [x] Tarefa 2.1.2: Criar `src/lib/math/rates.ts`
    - [x] Tarefa 2.1.3: Criar `src/lib/utils/formatters.ts`
  - [x] História 2.2: Algoritmos de Simulação SAC, Price e Amortizações Extraordinárias
    - [x] Tarefa 2.2.1: Implementar `src/lib/math/sac.ts`, `src/lib/math/price.ts` e `simulateSchedule`
    - [x] Tarefa 2.2.2: Implementar função fachada `runFullComparison` em `src/lib/math/simulator.ts`
    - [x] Tarefa 2.2.3: Criar Suíte de Testes Unitários em `src/lib/math/__tests__/simulator.test.ts` (5 cenários de teste)
    - [x] Critério de Aceite da Sprint 2 (`npm run test` passando 100% nos 5 cenários)
- [x] **SPRINT 3: Interface Interativa (Preact Islands) e Compartilhamento por URL**
  - [x] História 3.1: Serialização e Hidratação de Estado via Query Params (`urlParams.ts`)
    - [x] Tarefa 3.1.1: Implementar `src/lib/utils/urlParams.ts`
  - [x] História 3.2: Formulário Interativo, Cards de Resumo, Gráfico SVG e Tabela Paginada
    - [x] Tarefa 3.2.1: Implementar `src/components/calculator/InputForm.tsx`
    - [x] Tarefa 3.2.2: Implementar `src/components/calculator/ResultsSummary.tsx`
    - [x] Tarefa 3.2.3: Implementar `src/components/calculator/AmortizationChart.tsx`
    - [x] Tarefa 3.2.4: Implementar `src/components/calculator/EvolutionTable.tsx`
    - [x] Tarefa 3.2.5: Implementar `src/components/calculator/CalculatorContainer.tsx`
    - [x] Critério de Aceite da Sprint 3 (`npm run build` compilando ilhas Preact sem erros)
- [x] **SPRINT 4: Páginas Temáticas de Cauda Longa (Estratégia "Tool + Guide" e FAQ Schema)**
  - [x] História 4.1: Componente de FAQ Estático e Conteúdo SEO das 4 Rotas de Ferramenta
    - [x] Tarefa 4.1.1: Implementar `src/components/common/FaqAccordion.astro`
    - [x] Tarefa 4.1.2: Implementar Rota Principal `src/pages/index.astro`
    - [x] Tarefa 4.1.3: Implementar Rota `src/pages/tabela-sac-vs-price.astro`
    - [x] Tarefa 4.1.4: Implementar Rota `src/pages/amortizar-prazo-ou-parcela.astro`
    - [x] Tarefa 4.1.5: Implementar Rota `src/pages/amortizar-com-fgts.astro`
    - [x] Critério de Aceite da Sprint 4 (4 rotas geradas com conteúdos exclusivos e Schema JSON-LD)
- [x] **SPRINT 5: Compliance Google AdSense, LGPD, Páginas Institucionais e Auditoria Final**
  - [x] História 5.1: Páginas Institucionais, Jurídicas e Consentimento LGPD
    - [x] Tarefa 5.1.1: Implementar `src/pages/politica-de-privacidade.astro`
    - [x] Tarefa 5.1.2: Implementar `src/pages/termos-de-uso.astro`, `src/pages/sobre.astro` e `src/pages/contato.astro`
    - [x] Tarefa 5.1.3: Implementar `src/components/common/CookieConsent.astro` e incluí-lo no `BaseLayout.astro`
  - [x] História 5.2: Validação Final de Build, Testes e Checklist de Deploy no Cloudflare Pages
    - [x] Tarefa 5.2.1: Executar Bateria de Verificação Automatizada (`npm run test` + `npm run build` + verificação de artefatos em `dist/`)
- [x] **SPRINT 6: Refinamento de UX, Remoção de Placeholders AdSense e Navegação Profissional (Caminho 2)**
  - [x] História 6.1: Ocultar Placeholders Vazios de Anúncios (`AdSlot.astro`) até Aprovação do AdSense
    - [x] Tarefa 6.1.1: Atualizar `src/components/ads/AdSlot.astro` com prop `enabled?: boolean` (padrão `false`) sem renderizar caixas vazias
    - [x] Critério de Aceite da História 6.1 (`npm run build` sem caixas de "Espaço reservado" visíveis)
  - [x] História 6.2: Reestruturar Navegação e Links Internos (Caminho 2 — Sem Links Repetidos no Menu)
    - [x] Tarefa 6.2.1: Atualizar `src/components/common/Header.astro` para exibir apenas experiências distintas (`Simulador`, `Alugar ou Financiar`, `Guias`, `Sobre`, `Contato`)
    - [x] Tarefa 6.2.2: Atualizar `src/components/common/Footer.astro` e `src/components/calculator/ResultsSummary.tsx` removendo promessas de "outra calculadora" para páginas idênticas
    - [x] Tarefa 6.2.3: Ajustar textos âncora internos em `index.astro`, `tabela-sac-vs-price.astro`, `amortizar-prazo-ou-parcela.astro` e `amortizar-com-fgts.astro` para chamá-los honestamente de guias educativos
    - [x] Critério de Aceite da Sprint 6 (`npx tsc --noEmit` + `npm run build` sem erros)
- [ ] **SPRINT 7: Central Educativa (`/guias`) e 5 Artigos Aprofundados (1.200+ Palavras Cada)**
  - [ ] História 7.1: Layout Editorial (`GuideLayout.astro`), Schema `Article` e Página Índice (`/guias`)
    - [ ] Tarefa 7.1.1: Criar `src/data/guides.ts` (catálogo tipado de metadados dos guias)
    - [ ] Tarefa 7.1.2: Criar `src/layouts/GuideLayout.astro` com Schema JSON-LD `Article`, breadcrumb, tempo de leitura, artigos relacionados e CTA para simuladores
    - [ ] Tarefa 7.1.3: Criar página índice `src/pages/guias/index.astro` listando os guias educativos com cards responsivos
  - [ ] História 7.2: Redação e Implementação dos 5 Guias Aprofundados de Financiamento Imobiliário
    - [ ] Tarefa 7.2.1: Criar `src/pages/guias/amortizar-ou-investir.astro` (Amortizar ou investir no Tesouro Selic / CDB?)
    - [ ] Tarefa 7.2.2: Criar `src/pages/guias/tr-ipca-ou-poupanca.astro` (TR, IPCA ou Poupança: qual indexador escolher?)
    - [ ] Tarefa 7.2.3: Criar `src/pages/guias/o-que-e-cet-financiamento.astro` (O que é CET e como comparar propostas de bancos)
    - [ ] Tarefa 7.2.4: Criar `src/pages/guias/portabilidade-financiamento-imobiliario.astro` (Portabilidade de Financiamento: quando vale a pena e passo a passo)
    - [ ] Tarefa 7.2.5: Criar `src/pages/guias/custos-ocultos-compra-imovel.astro` (Seguros MIP e DFI, ITBI e Registro: custos ocultos do imóvel)
    - [ ] Critério de Aceite da Sprint 7 (`npm run build` gerando `/guias` + 5 artigos no `sitemap-0.xml` com Schema `Article` e `FAQPage`)
- [ ] **SPRINT 8: Nova Ferramenta — Calculadora Alugar vs. Financiar (`/alugar-ou-financiar`)**
  - [ ] História 8.1: Motor Matemático Alugar vs. Financiar 100% Client-Side + TDD (Vitest)
    - [ ] Tarefa 8.1.1: Criar contrato imutável `src/lib/math/rentVsBuyTypes.ts`
    - [ ] Tarefa 8.1.2: Implementar algoritmo puro `src/lib/math/rentVsBuy.ts`
    - [ ] Tarefa 8.1.3: Criar suíte de testes unitários `src/lib/math/__tests__/rentVsBuy.test.ts` (5 cenários obrigatórios)
    - [ ] Critério de Aceite da História 8.1 (`npm run test` passando 100% em todas as suítes)
  - [ ] História 8.2: Interface Interativa Preact + Gráfico SVG + Rota SEO `/alugar-ou-financiar`
    - [ ] Tarefa 8.2.1: Implementar `src/components/rent-vs-buy/RentVsBuyForm.tsx` (reutilizando `NumericInput` com suporte a `,` e `.`)
    - [ ] Tarefa 8.2.2: Implementar `src/components/rent-vs-buy/RentVsBuySummary.tsx` e `src/components/rent-vs-buy/RentVsBuyChart.tsx` (SVG puro zero-dependência)
    - [ ] Tarefa 8.2.3: Implementar `src/components/rent-vs-buy/RentVsBuyContainer.tsx` e rota `src/pages/alugar-ou-financiar.astro` ("Tool + Guide" + 5 FAQs)
  - [ ] História 8.3: Auditoria Final de Produção e Preparação para Reenvio ao Google AdSense
    - [ ] Tarefa 8.3.1: Executar bateria completa (`npx tsc --noEmit`, `npm run test`, `npm run build`) e validar todas as 15 URLs em `dist/sitemap-0.xml`

---

## 3. Backlog Ágil Detalhado (Sprints, Histórias, Tarefas e Testes)

---

### - [x] SPRINT 1: Fundação, Scaffolding SSG e Infraestrutura de SEO Base

* **Objetivo da Sprint:** Inicializar o projeto Astro estático com TypeScript, Preact, Tailwind CSS e Vitest, entregando o layout base responsivo, os componentes de metadados SEO/Schema.org e os slots de anúncio anti-CLS.
* **Entregável Testável ao Final da Sprint:** Aplicação compilando em HTML estático (`dist/`), renderizando uma página inicial esqueleto com nota 100 de Performance e SEO técnico no Lighthouse, contendo `robots.txt`, `ads.txt`, `sitemap-index.xml`, Header, Footer e AdSlots sem Layout Shift.

---

#### - [x] História 1.1: Setup do Projeto Astro SSG, Tailwind CSS, Preact e Vitest
> **Como** desenvolvedor, **quero** configurar o projeto base com Astro em modo SSG, Preact, Tailwind e Vitest **para** ter um ambiente de build determinístico e testável.

##### - [x] Tarefa 1.1.1: Criar `package.json`, `tsconfig.json`, `astro.config.mjs`, `tailwind.config.mjs` e `vitest.config.ts`
* **Ação:** Criar os arquivos de configuração na raiz do projeto.
* **Itens de Implementação da Tarefa 1.1.1:**
  - [x] Criar `package.json` na raiz do projeto:
    ```json
    {
      "name": "calculadora-amortizacao",
      "type": "module",
      "version": "1.0.0",
      "scripts": {
        "dev": "astro dev",
        "build": "astro build",
        "preview": "astro preview",
        "test": "vitest run",
        "test:watch": "vitest"
      },
      "dependencies": {
        "@astrojs/preact": "^3.5.0",
        "@astrojs/sitemap": "^3.2.0",
        "@astrojs/tailwind": "^5.1.0",
        "astro": "^4.16.0",
        "preact": "^10.24.0",
        "tailwindcss": "^3.4.14"
      },
      "devDependencies": {
        "@tailwindcss/typography": "^0.5.15",
        "typescript": "^5.6.3",
        "vitest": "^2.1.4"
      }
    }
    ```
  - [x] Criar `astro.config.mjs` na raiz do projeto:
    ```javascript
    import { defineConfig } from 'astro/config';
    import preact from '@astrojs/preact';
    import tailwind from '@astrojs/tailwind';
    import sitemap from '@astrojs/sitemap';

    export default defineConfig({
      site: 'https://calculadoraamortizacao.com.br',
      output: 'static',
      compressHTML: true,
      integrations: [
        preact(),
        tailwind(),
        sitemap(),
      ],
    });
    ```
  - [x] Criar `tailwind.config.mjs` na raiz do projeto:
    ```javascript
    import typography from '@tailwindcss/typography';

    /** @type {import('tailwindcss').Config} */
    export default {
      content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
      theme: {
        extend: {
          fontFamily: {
            sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
          },
        },
      },
      plugins: [typography],
    };
    ```
  - [x] Criar `tsconfig.json` na raiz do projeto:
    ```json
    {
      "extends": "astro/tsconfigs/strict",
      "compilerOptions": {
        "jsx": "react-jsx",
        "jsxImportSource": "preact",
        "baseUrl": ".",
        "paths": {
          "@/*": ["src/*"]
        }
      }
    }
    ```
  - [x] Criar `vitest.config.ts` na raiz do projeto:
    ```typescript
    import { defineConfig } from 'vitest/config';

    export default defineConfig({
      test: {
        include: ['src/**/*.test.ts'],
        environment: 'node',
      },
    });
    ```

##### - [x] Tarefa 1.1.2: Criar arquivos públicos obrigatórios (`public/robots.txt`, `public/ads.txt`, `public/favicon.svg`)
* **Itens de Implementação da Tarefa 1.1.2:**
  - [x] Criar `public/robots.txt`:
    ```txt
    User-agent: *
    Allow: /

    User-agent: Mediapartners-Google
    Allow: /

    Sitemap: https://calculadoraamortizacao.com.br/sitemap-index.xml
    ```
  - [x] Criar `public/ads.txt`:
    ```txt
    google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
    ```
  - [x] Criar `public/favicon.svg`: Ícone SVG simples (32x32) representando um gráfico financeiro verde (`#059669`).

* - [x] **Critério de Aceite da História 1.1:** Rodar `npm install` sem erros.

---

#### - [x] História 1.2: Componentes de SEO Técnico (`SeoMeta.astro` e `JsonLdSchema.astro`)
> **Como** mecanismo de busca (Googlebot), **quero** ler metatags canônicas, OpenGraph e dados estruturados JSON-LD válidos no `<head>` **para** indexar a ferramenta com rich snippets.

##### - [x] Tarefa 1.2.1: Implementar `src/components/seo/SeoMeta.astro`
* **Propriedades (Props Interface):**
  * `title: string` (obrigatório)
  * `description: string` (obrigatório)
  * `canonicalPath: string` (ex: `'/'` ou `'/tabela-sac-vs-price'`)
  * `ogType?: 'website' | 'article'` (default `'website'`)
* **Itens de Implementação da Tarefa 1.2.1:**
  - [x] Construir a URL canônica absoluta combinando `Astro.site` com `canonicalPath`.
  - [x] Renderizar `<title>{title}</title>`, `<meta name="description" content={description} />`, `<link rel="canonical" href={canonicalUrl} />`, `<meta name="robots" content="index, follow" />`.
  - [x] Renderizar tags OpenGraph (`og:title`, `og:description`, `og:url`, `og:type`, `og:locale="pt_BR"`, `og:site_name="Calculadora de Amortização"`) e Twitter Card (`twitter:card="summary_large_image"`).

##### - [x] Tarefa 1.2.2: Implementar `src/components/seo/JsonLdSchema.astro`
* **Propriedades (Props Interface):**
  ```typescript
  export interface FaqItem {
    question: string;
    answer: string;
  }
  interface Props {
    appName: string;
    appDescription: string;
    canonicalUrl: string;
    faqs?: FaqItem[];
  }
  ```
* **Itens de Implementação da Tarefa 1.2.2:**
  - [x] Renderizar tag `<script type="application/ld+json" set:html={JSON.stringify(webAppSchema)} />` do tipo `WebApplication` com `applicationCategory: "FinanceApplication"`, `operatingSystem: "All"`, `offers: { "@type": "Offer", "price": "0", "priceCurrency": "BRL" }`.
  - [x] Quando `faqs` for fornecido e tiver itens (`faqs.length > 0`), renderizar segunda tag `<script type="application/ld+json">` do tipo `FAQPage` mapeando cada item em `Question` e `acceptedAnswer`.

* - [x] **Critério de Aceite da História 1.2:** Ambos os componentes não possuem dependências client-side e geram HTML/JSON puro na compilação.

---

#### - [x] História 1.3: Layout Base, Navegação e Slots de Anúncios Anti-CLS
> **Como** usuário e anunciante, **quero** uma estrutura de página rápida com espaços de anúncios pré-alocados **para** navegar sem que o layout pule (CLS = 0).

##### - [x] Tarefa 1.3.1: Implementar `src/components/ads/AdSlot.astro`
* **Propriedades (Props Interface):**
  * `slotId: string`
  * `format: 'horizontal' | 'rectangle' | 'in-article'`
  * `label?: string` (default `'Publicidade'`)
* **Itens de Implementação da Tarefa 1.3.1 (Mapeamento de Classes Anti-CLS Obrigatório):**
  - [x] Quando `format === 'horizontal'`: aplicar `min-h-[100px] sm:min-h-[90px] w-full max-w-[728px]`
  - [x] Quando `format === 'rectangle'`: aplicar `min-h-[250px] w-full max-w-[336px]`
  - [x] Quando `format === 'in-article'`: aplicar `min-h-[250px] w-full max-w-[728px]`
  - [x] Renderizar `<aside aria-label="Publicidade" class="my-6 flex flex-col items-center justify-center print:hidden">` contendo o rótulo discreto `"Publicidade"` (`text-[11px] uppercase tracking-wider text-slate-400 mb-1`) e a `div` com `data-ad-slot={slotId}` e as classes de altura mínima fixa, borda tracejada sutil `border border-dashed border-slate-200 bg-slate-50/60 rounded-lg flex items-center justify-center text-xs text-slate-400`.

##### - [x] Tarefa 1.3.2: Implementar `src/components/common/Header.astro` e `src/components/common/Footer.astro`
* **Itens de Implementação da Tarefa 1.3.2:**
  - [x] Criar `src/components/common/Header.astro`: Cabeçalho semântico `<header>` oculto na impressão (`print:hidden`) com links diretos para as 4 páginas de ferramentas:
    1. `Calculadora Geral` (`/`)
    2. `SAC vs. Price` (`/tabela-sac-vs-price`)
    3. `Prazo ou Parcela?` (`/amortizar-prazo-ou-parcela`)
    4. `Amortizar com FGTS` (`/amortizar-com-fgts`)
  - [x] Criar `src/components/common/Footer.astro`: Rodapé semântico `<footer>` com duas colunas de links ("Simuladores" e "Institucional e Legal": `/sobre`, `/contato`, `/termos-de-uso`, `/politica-de-privacidade`) e nota de isenção de responsabilidade explícita: *"As simulações deste site têm caráter meramente informativo e educacional, não substituindo o cálculo oficial da sua instituição financeira."*

##### - [x] Tarefa 1.3.3: Implementar `src/layouts/BaseLayout.astro`
* **Propriedades:** Recebe `title`, `description`, `canonicalPath`, `faqs`.
* **Itens de Implementação da Tarefa 1.3.3:**
  - [x] Configurar `<html lang="pt-BR" class="scroll-smooth">` e `<head>` com `<meta charset="UTF-8" />`, `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, `<SeoMeta />` e `<JsonLdSchema />`.
  - [x] Configurar `<body class="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">` incluindo `<Header />`, `<AdSlot slotId="top-leaderboard" format="horizontal" />`, `<main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6"><slot /></main>` e `<Footer />`.

* - [x] **Critério de Aceite da Sprint 1:** Criar um `src/pages/index.astro` inicial utilizando `BaseLayout`, executar `npm run build` e verificar se `dist/index.html` e `dist/sitemap-index.xml` são gerados sem erros.

---

### - [x] SPRINT 2: Motor Matemático Financeiro 100% Client-Side (Core Engine & TDD)

* **Objetivo da Sprint:** Implementar toda a inteligência matemática de financiamento imobiliário (SAC, Price, amortização extra mensal e única/FGTS, redução de prazo vs. redução de parcela) com cobertura de testes unitários no Vitest.
* **Entregável Testável ao Final da Sprint:** Suíte de testes unitários (`npm run test`) passando 100% nos cenários de financiamento e amortização extraordinária.

---

#### - [x] História 2.1: Contratos TypeScript, Conversão de Taxas e Utilitários de Formatação
> **Como** motor de cálculo, **quero** contratos de dados estritos e funções de arredondamento determinísticas **para** evitar erros de ponto flutuante ou discrepâncias de tipos entre componentes.

##### - [x] Tarefa 2.1.1: Criar `src/lib/math/types.ts` (Contrato Imutável)
* **Itens de Implementação da Tarefa 2.1.1:**
  - [x] Criar `src/lib/math/types.ts` com o conteúdo exato:
    ```typescript
    export type AmortizationSystem = 'SAC' | 'PRICE';
    export type ExtraReductionStrategy = 'TERM' | 'INSTALLMENT'; // TERM = Reduzir Prazo, INSTALLMENT = Reduzir Parcela

    export interface SimulationInput {
      loanAmount: number;                // Valor financiado / Saldo devedor (R$) - ex: 300000
      annualInterestRate: number;        // Taxa de juros efetiva anual (%) - ex: 9.5
      totalMonths: number;               // Prazo total em meses - ex: 360
      system: AmortizationSystem;        // 'SAC' | 'PRICE'
      monthlyExtraPayment: number;       // Aporte extra recorrente mensal (R$) - ex: 500
      lumpSumPayment: number;            // Aporte único / FGTS (R$) - ex: 30000
      lumpSumMonth: number;              // Mês em que ocorre o aporte único (1 a totalMonths) - ex: 12
      recurringFgtsAmount: number;       // Valor do FGTS usado a cada 24 meses (R$) - ex: 0
      reductionStrategy: ExtraReductionStrategy; // 'TERM' | 'INSTALLMENT'
    }

    export interface InstallmentRow {
      month: number;                     // Número da parcela (1..N)
      baseInstallment: number;           // Prestação obrigatória do mês (Amortização + Juros)
      interest: number;                  // Juros pagos no mês
      scheduledAmortization: number;     // Amortização regular da parcela
      extraAmortization: number;         // Amortização extraordinária aplicada no mês (mensal + único + FGTS)
      totalPaidInMonth: number;          // Total desembolsado no mês (baseInstallment + extraAmortization)
      remainingBalance: number;          // Saldo devedor final após todos os abates do mês
    }

    export interface SimulationSummary {
      system: AmortizationSystem;
      originalMonths: number;
      actualMonths: number;              // Quantidade real de meses até quitar
      monthsSaved: number;               // originalMonths - actualMonths
      totalPaid: number;                 // Soma de tudo pago
      totalInterest: number;             // Soma de todos os juros pagos
      totalExtraPaid: number;            // Soma de todas as amortizações extras
      firstInstallment: number;          // Valor da 1ª prestação base
      lastInstallment: number;           // Valor da última prestação base
      schedule: InstallmentRow[];        // Tabela mês a mês completa
    }

    export interface ComparisonResult {
      input: SimulationInput;
      baseline: SimulationSummary;       // Simulação original SEM aportes extras
      withExtras: SimulationSummary;     // Simulação COM os aportes extras configurados
      alternateSystemBaseline: SimulationSummary; // Se input for SAC, traz PRICE (e vice-versa) para comparação
      interestSaved: number;             // baseline.totalInterest - withExtras.totalInterest
      monthsSaved: number;               // baseline.actualMonths - withExtras.actualMonths
    }
    ```

##### - [x] Tarefa 2.1.2: Criar `src/lib/math/rates.ts`
* **Itens de Implementação da Tarefa 2.1.2:**
  - [x] Implementar `roundCurrency(value: number): number`:
    * `return Math.round((value + Number.EPSILON) * 100) / 100;`
  - [x] Implementar `annualToMonthlyRate(annualRatePercent: number): number`:
    * Se `annualRatePercent <= 0`, retorna `0`.
    * Fórmula: `Math.pow(1 + annualRatePercent / 100, 1 / 12) - 1`.
  - [x] Implementar `calculatePriceInstallment(balance: number, monthlyRate: number, remainingMonths: number): number`:
    * Se `remainingMonths <= 0` ou `balance <= 0`, retorna `0`.
    * Se `monthlyRate === 0`, retorna `roundCurrency(balance / remainingMonths)`.
    * Fórmula Price: `const factor = Math.pow(1 + monthlyRate, remainingMonths); return roundCurrency(balance * ((monthlyRate * factor) / (factor - 1)));`

##### - [x] Tarefa 2.1.3: Criar `src/lib/utils/formatters.ts`
* **Itens de Implementação da Tarefa 2.1.3:**
  - [x] Implementar `formatBRL(value: number): string`: Usa `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)`.
  - [x] Implementar `formatPercent(value: number): string`: Formata com 2 casas decimais e sufixo `%`.
  - [x] Implementar `formatMonthsToYearsAndMonths(months: number): string`: Exemplo: `360` -> `"30 anos (360 meses)"`, `42` -> `"3 anos e 6 meses (42 meses)"`, `8` -> `"8 meses"`.

---

#### - [x] História 2.2: Algoritmos de Simulação SAC, Price e Amortizações Extraordinárias
> **Como** usuário simulando meu financiamento, **quero** calcular com exatidão cada parcela mensal considerando aportes extras no prazo ou na parcela **para** saber exatamente quanto economizarei em juros e tempo.

##### - [x] Tarefa 2.2.1: Implementar `src/lib/math/sac.ts` e `src/lib/math/price.ts` (ou unificado modularmente em `src/lib/math/simulator.ts`)
* **Itens de Implementação da Tarefa 2.2.1 (`simulateSchedule(input: SimulationInput, applyExtras: boolean): SimulationSummary`):**
  - [x] Inicializar `balance = roundCurrency(input.loanAmount)`, `remainingMonths = input.totalMonths`, `monthlyRate = annualToMonthlyRate(input.annualInterestRate)`, `month = 1`.
  - [x] Configurar amortização inicial para `SAC` (`currentSacAmortization = roundCurrency(balance / remainingMonths)`) e prestação inicial para `PRICE` (`currentPriceInstallment = calculatePriceInstallment(balance, monthlyRate, remainingMonths)`).
  - [x] Implementar loop `while (balance > 0.009 && month <= input.totalMonths)` calculando juros, amortização regular e prestação base com ajuste de centavos na última parcela.
  - [x] Aplicar cálculo de aportes extras (`monthlyExtraPayment`, `lumpSumPayment` no `lumpSumMonth` e `recurringFgtsAmount` a cada 24 meses) limitado ao saldo devedor atual.
  - [x] Implementar recálculo pós-aporte para estratégia `'INSTALLMENT'` (reduz parcela mantendo prazo) e `'TERM'` (mantém parcela/amortização reduzindo prazo).
  - [x] Consolidar somatórios (`totalPaid`, `totalInterest`, `totalExtraPaid`, `actualMonths`, `monthsSaved`) e retornar `SimulationSummary`.

##### - [x] Tarefa 2.2.2: Implementar função fachada `runFullComparison(input: SimulationInput): ComparisonResult` em `src/lib/math/simulator.ts`
* **Itens de Implementação da Tarefa 2.2.2:**
  - [x] Executar `baseline = simulateSchedule(input, false)`.
  - [x] Executar `withExtras = simulateSchedule(input, true)`.
  - [x] Executar `alternateSystemBaseline = simulateSchedule({ ...input, system: input.system === 'SAC' ? 'PRICE' : 'SAC' }, false)`.
  - [x] Calcular `interestSaved` e `monthsSaved` e retornar `ComparisonResult`.

##### - [x] Tarefa 2.2.3: Criar Suíte de Testes Unitários em `src/lib/math/__tests__/simulator.test.ts`
* **Cenários de Teste Obrigatórios (Marcar cada teste após passar no Vitest):**
  - [x] **Teste 1 (SAC Base):** R$ 300.000, 360 meses, 9.5% a.a., sem extras -> Verificar se `actualMonths === 360`, se a amortização mensal constante é `R$ 833,33`, se o saldo final na parcela 360 é `R$ 0,00` e se a 1ª parcela é maior que a última.
  - [x] **Teste 2 (Price Base):** R$ 300.000, 360 meses, 9.5% a.a., sem extras -> Verificar se `actualMonths === 360`, se as prestações base são constantes, se o saldo final zera e se `price.totalInterest > sac.totalInterest`.
  - [x] **Teste 3 (Amortização Extra no Prazo - `TERM`):** R$ 300.000, 360 meses, 9.5% a.a., SAC, aporte mensal extra de R$ 1.000 -> Verificar se `withExtras.actualMonths < 180` e `interestSaved > 100000`.
  - [x] **Teste 4 (Amortização Extra na Parcela `INSTALLMENT` vs Prazo `TERM`):** Com os mesmos aportes extras, verificar se a estratégia `TERM` economiza mais juros que a estratégia `INSTALLMENT` (`resTerm.interestSaved > resInstallment.interestSaved`).
  - [x] **Teste 5 (Aporte Único FGTS maior que o saldo devedor):** Verificar que o saldo nunca fica negativo (`remainingBalance === 0`) e o financiamento encerra imediatamente no mês do aporte.

* - [x] **Critério de Aceite da Sprint 2:** Executar `npm run test` e obter 100% de aprovação em todos os 5 testes.

---

### - [x] SPRINT 3: Interface Interativa (Preact Islands) e Compartilhamento por URL

* **Objetivo da Sprint:** Construir a ilha interativa da calculadora em Preact (`client:load`), permitindo simulação instantânea em tempo real, gráfico SVG leve comparativo, tabela de evolução paginada e compartilhamento de link parametrizado.
* **Entregável Testável ao Final da Sprint:** Calculadora funcional na página inicial atualizando cards, gráfico e tabela em tempo real ao alterar qualquer campo, além de ler e gravar parâmetros na URL.

---

#### - [x] História 3.1: Serialização e Hidratação de Estado via Query Params (`urlParams.ts`)
> **Como** usuário, **quero** copiar um link com os dados exatos da minha simulação **para** enviar no WhatsApp ou salvar nos favoritos.

##### - [x] Tarefa 3.1.1: Implementar `src/lib/utils/urlParams.ts`
* **Itens de Implementação da Tarefa 3.1.1:**
  - [x] Definir `DEFAULT_SIMULATION_INPUT: SimulationInput` (`loanAmount: 300000`, `annualInterestRate: 9.5`, `totalMonths: 360`, `system: 'SAC'`, `monthlyExtraPayment: 500`, `lumpSumPayment: 0`, `lumpSumMonth: 12`, `recurringFgtsAmount: 0`, `reductionStrategy: 'TERM'`).
  - [x] Implementar `parseSimulationFromUrl(searchString: string, fallbackPreset?: Partial<SimulationInput>): SimulationInput` lendo chaves curtas (`v`, `t`, `m`, `s`, `em`, `lu`, `lm`, `fg`, `st`) com limites de segurança (clamping).
  - [x] Implementar `buildSimulationShareUrl(baseUrl: string, input: SimulationInput): string`.

---

#### - [x] História 3.2: Formulário Interativo, Cards de Resumo, Gráfico SVG e Tabela Paginada
> **Como** usuário, **quero** preencher os dados do financiamento e visualizar imediatamente o impacto em cards de destaque, gráfico comparativo e tabela mensal **para** tomar minha decisão financeira.

##### - [x] Tarefa 3.2.1: Implementar `src/components/calculator/InputForm.tsx`
* **Itens de Implementação da Tarefa 3.2.1:**
  - [x] Campo **Saldo Devedor / Valor Financiado (R$)** com botões rápidos de atalho (`R$ 200 mil`, `R$ 350 mil`, `R$ 500 mil`).
  - [x] Campo **Taxa de Juros Anual (% a.a.)** (`step="0.05"`).
  - [x] Campo **Prazo Restante (Meses)** (`min="1" max="420"`) exibindo o equivalente em anos.
  - [x] Seletor **Sistema de Amortização** (`Tabela SAC` vs `Tabela Price`).
  - [x] Seção **"Simular Amortizações Extras"**: seletor de estratégia (`Reduzir Prazo` vs `Reduzir Valor da Parcela`), `Aporte Extra Mensal Fixo (R$)`, `Aporte Único / FGTS Pontual (R$)` + `No Mês nº`, e `Usar FGTS a cada 2 anos (R$)`.

##### - [x] Tarefa 3.2.2: Implementar `src/components/calculator/ResultsSummary.tsx`
* **Itens de Implementação da Tarefa 3.2.2:**
  - [x] Renderizar os 4 Cards principais (Economia Total de Juros, Tempo Economizado, Total de Juros Pagos, Custo Efetivo Total Pago).
  - [x] Renderizar barra comparativa rápida SAC vs. Price usando `result.alternateSystemBaseline`.

##### - [x] Tarefa 3.2.3: Implementar `src/components/calculator/AmortizationChart.tsx` (Gráfico SVG Puro Zero-Dependência)
* **Itens de Implementação da Tarefa 3.2.3:**
  - [x] Renderizar `<svg viewBox="0 0 700 280" class="w-full h-auto overflow-visible" role="img" aria-label="Gráfico de evolução do saldo devedor">` com linhas de grade horizontais (0% a 100%).
  - [x] Desenhar curva cinza tracejada para `baseline` e curva verde sólida com área preenchida para `withExtras`, além de legenda clara.

##### - [x] Tarefa 3.2.4: Implementar `src/components/calculator/EvolutionTable.tsx`
* **Itens de Implementação da Tarefa 3.2.4:**
  - [x] Renderizar tabela com colunas `Mês`, `Prestação Base`, `Juros`, `Amortização Regular`, `Aporte Extra`, `Total Pago no Mês`, `Saldo Devedor`.
  - [x] Implementar paginação (`24` meses por página + opção `Ver Tudo`) e destaque verde suave nas linhas onde `extraAmortization > 0`.

##### - [x] Tarefa 3.2.5: Implementar `src/components/calculator/CalculatorContainer.tsx`
* **Itens de Implementação da Tarefa 3.2.5:**
  - [x] Gerenciar estado inicial com `DEFAULT_SIMULATION_INPUT` + `initialPreset` e hidratação via `parseSimulationFromUrl` no `useEffect`.
  - [x] Implementar botões **"Copiar Link desta Simulação"** (com feedback visual) e **"Imprimir / Salvar PDF"** (`window.print()`).
  - [x] Integrar `<InputForm />`, `<ResultsSummary />`, `<AmortizationChart />` e `<EvolutionTable />`.

* - [x] **Critério de Aceite da Sprint 3:** `npm run build` compila a ilha Preact sem erros de TypeScript e o bundle JS do cliente fica abaixo de `25 KB` gzipado.

---

### - [x] SPRINT 4: Páginas Temáticas de Cauda Longa (Estratégia "Tool + Guide" e FAQ Schema)

* **Objetivo da Sprint:** Construir as 4 páginas de destino (Landing Pages de SEO) combinando a calculadora pré-configurada no topo (*Above the Fold*) com guias técnicos densos, fórmulas explicadas, tabelas comparativas e FAQs estruturados logo abaixo (*Below the Fold*).
* **Entregável Testável ao Final da Sprint:** As 4 rotas principais (`/`, `/tabela-sac-vs-price`, `/amortizar-prazo-ou-parcela`, `/amortizar-com-fgts`) geradas estaticamente com conteúdo exclusivo de mais de 1.000 palavras e Schema JSON-LD válido em cada uma.

---

#### - [x] História 4.1: Componente de FAQ Estático e Conteúdo SEO das 4 Rotas de Ferramenta
> **Como** usuário vindo do Google, **quero** encontrar a calculadora já ajustada para minha dúvida específica e ler uma explicação confiável logo abaixo **para** entender a matemática por trás do resultado.

##### - [x] Tarefa 4.1.1: Implementar `src/components/common/FaqAccordion.astro`
* **Itens de Implementação da Tarefa 4.1.1:**
  - [x] Criar acordeão HTML nativo com `<details>` e `<summary>` sem JavaScript adicional.

##### - [x] Tarefa 4.1.2: Implementar Rota Principal `src/pages/index.astro`
* **Itens de Implementação da Tarefa 4.1.2:**
  - [x] Configurar SEO (`title`, `description`, `canonicalPath: '/'`).
  - [x] Incluir `<CalculatorContainer client:load />` e `<AdSlot slotId="mid-content-home" format="in-article" />`.
  - [x] Redigir guia completo em `<article>` (funcionamento da amortização, exemplo numérico prático, fórmulas SAC e Price, links internos).
  - [x] Incluir `<FaqAccordion items={homeFaqs} />` com mínimo de 6 perguntas integradas ao JSON-LD.

##### - [x] Tarefa 4.1.3: Implementar Rota `src/pages/tabela-sac-vs-price.astro`
* **Itens de Implementação da Tarefa 4.1.3:**
  - [x] Configurar SEO (`canonicalPath: '/tabela-sac-vs-price'`) e preset comparativo (`loanAmount: 350000`, `annualInterestRate: 9.8`, `totalMonths: 360`, `monthlyExtraPayment: 0`).
  - [x] Redigir artigo exclusivo com tabela HTML comparativa (SAC vs Price) e 5 FAQs específicos integrados ao JSON-LD.

##### - [x] Tarefa 4.1.4: Implementar Rota `src/pages/amortizar-prazo-ou-parcela.astro`
* **Itens de Implementação da Tarefa 4.1.4:**
  - [x] Configurar SEO (`canonicalPath: '/amortizar-prazo-ou-parcela'`) e preset (`loanAmount: 300000`, `annualInterestRate: 9.5`, `totalMonths: 360`, `monthlyExtraPayment: 800`, `reductionStrategy: 'TERM'`).
  - [x] Redigir artigo exclusivo sobre redução de prazo vs. parcela, estratégia híbrida (bola de neve) e 5 FAQs específicos integrados ao JSON-LD.

##### - [x] Tarefa 4.1.5: Implementar Rota `src/pages/amortizar-com-fgts.astro`
* **Itens de Implementação da Tarefa 4.1.5:**
  - [x] Configurar SEO (`canonicalPath: '/amortizar-com-fgts'`) e preset FGTS (`loanAmount: 280000`, `annualInterestRate: 9.0`, `lumpSumPayment: 25000`, `recurringFgtsAmount: 12000`, `highlightFgts: true`).
  - [x] Redigir artigo exclusivo com regras de uso do FGTS a cada 2 anos, passo a passo no banco e 5 FAQs específicos integrados ao JSON-LD.

* - [x] **Critério de Aceite da Sprint 4:** As 4 páginas compilam sem erros, possuem links cruzados entre si e cada uma gera metadados e Schema `FAQPage` próprios.

---

### - [x] SPRINT 5: Compliance Google AdSense, LGPD, Páginas Institucionais e Auditoria Final

* **Objetivo da Sprint:** Criar todas as páginas jurídicas e institucionais exigidas pelo Google AdSense, adicionar o aviso de consentimento de cookies compatível com a LGPD (sem provocar CLS) e realizar a validação final de produção.
* **Entregável Testável ao Final da Sprint:** Site 100% pronto para deploy no Cloudflare Pages e submissão imediata ao Google Search Console e Google AdSense.

---

#### - [x] História 5.1: Páginas Institucionais, Jurídicas e Consentimento LGPD
> **Como** revisor do Google AdSense, **quero** verificar páginas reais de Política de Privacidade (com menção a cookies DART/AdSense e LGPD), Termos de Uso, Sobre e Contato **para** aprovar a monetização do domínio.

##### - [x] Tarefa 5.1.1: Implementar `src/pages/politica-de-privacidade.astro`
* **Itens de Implementação da Tarefa 5.1.1:**
  - [x] Explicar processamento 100% client-side sem coleta de dados financeiros em servidor.
  - [x] Incluir cláusula de cookies de publicidade do Google AdSense com link para `https://adssettings.google.com`.
  - [x] Incluir seção de direitos do titular conforme a LGPD (Lei nº 13.709/2018).

##### - [x] Tarefa 5.1.2: Implementar `src/pages/termos-de-uso.astro`, `src/pages/sobre.astro` e `src/pages/contato.astro`
* **Itens de Implementação da Tarefa 5.1.2:**
  - [x] Criar `src/pages/termos-de-uso.astro` (caráter educativo, isenção sobre seguros MIP/DFI, taxas e TR/IPCA).
  - [x] Criar `src/pages/sobre.astro` (metodologia matemática oficial e objetivo do projeto).
  - [x] Criar `src/pages/contato.astro` (canal de contato institucional).

##### - [x] Tarefa 5.1.3: Implementar `src/components/common/CookieConsent.astro` e incluí-lo no `BaseLayout.astro`
* **Itens de Implementação da Tarefa 5.1.3:**
  - [x] Criar banner com posicionamento `fixed bottom-4 left-4 right-4 z-50` (CLS = 0) controlado por `localStorage.getItem('cookie_consent_accepted')`.
  - [x] Integrar `<CookieConsent />` no `src/layouts/BaseLayout.astro`.

---

#### - [x] História 5.2: Validação Final de Build, Testes e Checklist de Deploy no Cloudflare Pages
> **Como** engenheiro responsável pelo lançamento, **quero** validar todos os artefatos gerados em `dist/` **para** garantir que não existam links quebrados, erros de tipagem ou falhas de SEO.

##### - [x] Tarefa 5.2.1: Executar Bateria de Verificação Automatizada
* **Checklist Obrigatório de Testes e Artefatos:**
  - [x] `npm run test` executado com 100% dos testes unitários aprovados.
  - [x] `npm run build` executado com código de saída `0` (sem erros de compilação ou tipagem).
  - [x] Verificar geração de `dist/index.html`.
  - [x] Verificar geração de `dist/tabela-sac-vs-price/index.html`.
  - [x] Verificar geração de `dist/amortizar-prazo-ou-parcela/index.html`.
  - [x] Verificar geração de `dist/amortizar-com-fgts/index.html`.
  - [x] Verificar geração de `dist/politica-de-privacidade/index.html`.
  - [x] Verificar geração de `dist/termos-de-uso/index.html`.
  - [x] Verificar geração de `dist/sobre/index.html`.
  - [x] Verificar geração de `dist/contato/index.html`.
  - [x] Verificar geração de `dist/sitemap-index.xml` e `dist/sitemap-0.xml`.
  - [x] Verificar geração de `dist/robots.txt` e `dist/ads.txt`.

---

### - [x] SPRINT 6: Refinamento de UX, Remoção de Placeholders AdSense e Navegação Profissional (Caminho 2)

* **Objetivo da Sprint:** Eliminar o visual de "site em construção" (caixas vazias de publicidade) e reorganizar a navegação interna para que o menu superior apresente exclusivamente experiências distintas, mantendo as rotas secundárias de cauda longa indexáveis e linkadas honestamente como guias educativos.
* **Entregável Testável ao Final da Sprint:** Site sem caixas tracejadas de "Espaço reservado", menu superior enxuto e profissional, build estático compilando sem erros (`npm run build`).

---

#### - [x] História 6.1: Ocultar Placeholders Vazios de Anúncios (`AdSlot.astro`) até Aprovação do AdSense
> **Como** visitante e revisor do Google AdSense, **quero** visualizar um site limpo e finalizado sem caixas tracejadas vazias de "Espaço reservado" **para** perceber profissionalismo e conteúdo autêntico.

##### - [x] Tarefa 6.1.1: Atualizar `src/components/ads/AdSlot.astro` com prop `enabled?: boolean` (padrão `false`)
* **Diretriz Anti-Alucinação:** Não deletar o arquivo `AdSlot.astro` nem remover suas chamadas nas páginas, pois os blocos serão ativados futuramente após a aprovação do AdSense. Apenas condicionar a renderização à prop `enabled`.
* **Itens de Implementação da Tarefa 6.1.1:**
  - [x] Adicionar `enabled?: boolean;` na interface `Props` de `src/components/ads/AdSlot.astro` com valor padrão `enabled = false`.
  - [x] Envolver todo o `<aside aria-label="Publicidade" ...>` em `{enabled && ( ... )}` para que **nenhum HTML de caixa vazia** seja renderizado enquanto `enabled` for `false`.
  - [x] Manter intactas todas as classes anti-CLS (`min-h-[100px] sm:min-h-[90px]`, `min-h-[250px]`) dentro do bloco condicional para uso futuro.

* - [x] **Critério de Aceite da História 6.1:** Rodar `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` e confirmar que `dist/index.html` não contém o texto `"Espaço reservado"`.

---

#### - [x] História 6.2: Reestruturar Navegação e Links Internos (Caminho 2 — Sem Links Repetidos no Menu)
> **Como** visitante do site, **quero** que cada item do menu principal leve a uma funcionalidade ou seção realmente diferente **para** não ter a sensação de estar clicando em páginas duplicadas.

##### - [x] Tarefa 6.2.1: Atualizar `src/components/common/Header.astro`
* **Itens de Implementação da Tarefa 6.2.1:**
  - [x] Substituir o array `navLinks` em `src/components/common/Header.astro` exatamente por:
    ```typescript
    const navLinks = [
      { href: '/', label: 'Simulador' },
      { href: '/alugar-ou-financiar', label: 'Alugar ou Financiar' },
      { href: '/guias', label: 'Guias' },
      { href: '/sobre', label: 'Sobre' },
      { href: '/contato', label: 'Contato' },
    ];
    ```
  - [x] Ajustar `isActive` para marcar `/guias` como ativo tanto em `/guias` quanto em qualquer subrota `/guias/...`.

##### - [x] Tarefa 6.2.2: Atualizar `src/components/common/Footer.astro` e `src/components/calculator/ResultsSummary.tsx`
* **Itens de Implementação da Tarefa 6.2.2:**
  - [x] Em `src/components/common/Footer.astro`, organizar as colunas de links de forma clara e honesta:
    * Coluna 1 (**Ferramentas**): `Simulador de Amortização` (`/`), `Alugar ou Financiar` (`/alugar-ou-financiar`), `Central de Guias` (`/guias`).
    * Coluna 2 (**Guias de Amortização**): `Guia: Tabela SAC vs. Price` (`/tabela-sac-vs-price`), `Guia: Prazo ou Parcela?` (`/amortizar-prazo-ou-parcela`), `Guia: Amortizar com FGTS` (`/amortizar-com-fgts`).
    * Coluna 3 (**Institucional e Legal**): `Sobre e Metodologia` (`/sobre`), `Contato` (`/contato`), `Termos de Uso` (`/termos-de-uso`), `Política de Privacidade` (`/politica-de-privacidade`).
    * *(Isso evita que `/tabela-sac-vs-price`, `/amortizar-prazo-ou-parcela` e `/amortizar-com-fgts` virem páginas órfãs sem enganar o usuário.)*
  - [x] Em `src/components/calculator/ResultsSummary.tsx`, alterar o texto do link da barra comparativa de `"Ver comparativo completo →"` para `"Entenda as diferenças entre SAC e Price →"` (deixando claro que leva à explicação/guia).

##### - [x] Tarefa 6.2.3: Ajustar textos âncora internos nas 4 páginas de amortização
* **Itens de Implementação da Tarefa 6.2.3:**
  - [x] Revisar os links internos nos `<article>` de `src/pages/index.astro`, `src/pages/tabela-sac-vs-price.astro`, `src/pages/amortizar-prazo-ou-parcela.astro` e `src/pages/amortizar-com-fgts.astro` para que nunca prometam *"outro simulador"*, usando rótulos honestos de leitura educativa (ex.: *"Leia nosso guia completo: Amortizar no Prazo ou na Parcela"*, *"Confira a tabela comparativa completa de SAC vs. Price"*, *"Veja as regras atualizadas de uso do FGTS"*).

* - [x] **Critério de Aceite da Sprint 6:** Executar `npx tsc --noEmit` e `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` com código de saída `0`.

---

### - [ ] SPRINT 7: Central Educativa (`/guias`) e 5 Artigos Aprofundados (1.200+ Palavras Cada)

* **Objetivo da Sprint:** Transformar o site em um portal de referência em educação financeira imobiliária com uma central `/guias` estruturada e 5 artigos inéditos, aprofundados, com tabelas comparativas HTML, exemplos numéricos reais, JSON-LD `Article` + `FAQPage` e interligação natural para os simuladores.
* **Entregável Testável ao Final da Sprint:** 6 novas URLs estáticas (`/guias` + 5 artigos) compilando sem erros, presentes no `dist/sitemap-0.xml` e com conteúdo original substancial.

---

#### - [ ] História 7.1: Catálogo de Guias, Layout Editorial (`GuideLayout.astro`) e Página Índice (`/guias`)
> **Como** leitor e mecanismo de busca, **quero** navegar por uma central de guias bem organizada com tempo de leitura, breadcrumbs e dados estruturados `Article` **para** encontrar respostas confiáveis sobre financiamento imobiliário.

##### - [ ] Tarefa 7.1.1: Criar `src/data/guides.ts` (Catálogo Centralizado e Tipado)
* **Conteúdo Exato do Contrato em `src/data/guides.ts`:**
  ```typescript
  export interface GuideMeta {
    slug: string;          // ex: 'amortizar-ou-investir'
    href: string;          // ex: '/guias/amortizar-ou-investir'
    title: string;
    description: string;
    category: string;      // ex: 'Estratégia', 'Taxas e Índices', 'Custos'
    readingMinutes: number;
    publishedDate: string; // formato ISO '2026-12-05'
  }
  ```
* **Itens de Implementação da Tarefa 7.1.1:**
  - [ ] Criar `src/data/guides.ts` exportando `GuideMeta` e o array `GUIDES: GuideMeta[]` contendo exatamente os 5 guias da História 7.2:
    1. `amortizar-ou-investir`
    2. `tr-ipca-ou-poupanca`
    3. `o-que-e-cet-financiamento`
    4. `portabilidade-financiamento-imobiliario`
    5. `custos-ocultos-compra-imovel`

##### - [ ] Tarefa 7.1.2: Criar `src/layouts/GuideLayout.astro`
* **Props Interface:**
  ```typescript
  interface Props {
    title: string;
    description: string;
    canonicalPath: string;
    category: string;
    readingMinutes: number;
    publishedDate: string;
    faqs: FaqItem[];
    ctaHref?: string;      // default '/'
    ctaLabel?: string;     // default 'Simular minha amortização agora'
  }
  ```
* **Itens de Implementação da Tarefa 7.1.2:**
  - [ ] Envolver o conteúdo usando `BaseLayout` (`ogType="article"`, passando `title`, `description`, `canonicalPath`, `faqs`).
  - [ ] Injetar `<script type="application/ld+json">` adicional do tipo `Article` (`headline`, `description`, `datePublished`, `dateModified`, `inLanguage: 'pt-BR'`, `author: { '@type': 'Organization', name: 'Amortiza Certo' }`, `publisher: { '@type': 'Organization', name: 'Amortiza Certo' }`).
  - [ ] Renderizar breadcrumb acessível (`Início / Guias / {title}`), badge de categoria, tempo de leitura (`{readingMinutes} min de leitura`), corpo do artigo dentro de `<article class="prose prose-slate max-w-none bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">`, bloco de CTA discreto apontando para o simulador (`/` ou `/alugar-ou-financiar`), `<FaqAccordion items={faqs} />` e seção **"Leia também"** listando automaticamente 3 outros guias de `GUIDES` (excluindo o atual).

##### - [ ] Tarefa 7.1.3: Criar página índice `src/pages/guias/index.astro`
* **Itens de Implementação da Tarefa 7.1.3:**
  - [ ] Configurar SEO (`title: 'Guias de Financiamento Imobiliário e Amortização | Amortiza Certo'`, `canonicalPath: '/guias'`).
  - [ ] Renderizar grid responsivo (`grid-cols-1 md:grid-cols-2 gap-6`) exibindo cards para todos os 5 guias de `GUIDES` (categoria, tempo de leitura, título, resumo e link `"Ler guia completo →"`).
  - [ ] Incluir seção secundária **"Guias Rápidos com Simulador Integrado"** listando links editoriais claros para `/tabela-sac-vs-price`, `/amortizar-prazo-ou-parcela` e `/amortizar-com-fgts`.

---

#### - [ ] História 7.2: Redação e Implementação dos 5 Guias Aprofundados (1.200+ Palavras Cada)
> **Como** comprador de imóvel ou mutuário, **quero** ler guias completos com cálculos reais, tabelas comparativas e respostas práticas **para** tomar decisões financeiras seguras sem depender apenas da palavra do gerente do banco.

* **Diretrizes Obrigatórias de Qualidade para TODOS os 5 Guias (Anti-Alucinação / AdSense):**
  * Cada página deve conter **no mínimo 1.200 palavras** de conteúdo original, didático e técnico em português do Brasil (`pt-BR`).
  * Cada guia deve conter **pelo menos 1 tabela HTML comparativa** (`<div class="overflow-x-auto not-prose my-6 rounded-xl border border-slate-200"><table>...</table></div>`) e **pelo menos 1 exemplo numérico realista** passo a passo.
  * Cada guia deve definir **4 a 5 perguntas e respostas** no array `faqs: FaqItem[]` passadas ao `GuideLayout`.
  * Nunca usar placeholders (`Lorem ipsum`, `TBD`, `em breve`).

##### - [ ] Tarefa 7.2.1: Criar `src/pages/guias/amortizar-ou-investir.astro`
* **Rota:** `/guias/amortizar-ou-investir`
* **Tema:** *Amortizar o financiamento ou investir no Tesouro Selic / CDB?*
* **Tópicos Obrigatórios:**
  - [ ] A regra de ouro da comparação: **CET do financiamento vs. Rentabilidade Líquida** (descontando Imposto de Renda de 22,5% a 15% e taxa B3).
  - [ ] Tabela HTML comparativa com taxas reais de mercado (Selic/CDI 100%, LCI/LCA isentas de IR vs. CET de financiamento de 9%, 10% e 11% a.a.).
  - [ ] Exemplo numérico comparando aplicar R$ 50.000 em CDB 100% CDI vs. amortizar no prazo de um contrato SAC a 9,8% a.a. + TR.
  - [ ] Fatores além da matemática: reserva de emergência (liquidez), risco de queda da Selic e tranquilidade psicológica.
  - [ ] 5 FAQs integrados ao `GuideLayout` + CTA para `/`.

##### - [ ] Tarefa 7.2.2: Criar `src/pages/guias/tr-ipca-ou-poupanca.astro`
* **Rota:** `/guias/tr-ipca-ou-poupanca`
* **Tema:** *TR, IPCA ou Poupança: qual indexador escolher no financiamento imobiliário?*
* **Tópicos Obrigatórios:**
  - [ ] Explicação clara de como a correção monetária atualiza o **saldo devedor** antes do cálculo da parcela.
  - [ ] Análise detalhada das 4 modalidades: **TR + Taxa Fixa**, **IPCA + Taxa Fixa**, **Poupança + Taxa Fixa** e **Taxa Fixa pura**.
  - [ ] Tabela HTML comparativa (Previsibilidade, Risco de disparada da parcela, Comportamento com Selic alta/baixa, Perfil indicado).
  - [ ] Simulação numérica de estresse: o que acontece com o saldo devedor de R$ 300.000 em um ano com IPCA a 8% vs. TR a 1,5%.
  - [ ] 5 FAQs integrados ao `GuideLayout` + CTA para `/`.

##### - [ ] Tarefa 7.2.3: Criar `src/pages/guias/o-que-e-cet-financiamento.astro`
* **Rota:** `/guias/o-que-e-cet-financiamento`
* **Tema:** *O que é CET (Custo Efetivo Total) e como comparar propostas de bancos*
* **Tópicos Obrigatórios:**
  - [ ] Diferença entre taxa nominal, taxa efetiva de juros e **CET (Custo Efetivo Total)** segundo as normas do Banco Central.
  - [ ] Todos os componentes que entram no CET: juros, seguros obrigatórios (MIP e DFI), tarifa de avaliação do imóvel, taxa de administração mensal e eventuais encargos.
  - [ ] Tabela HTML simulando 2 propostas bancárias reais (Banco A com juros de 9,2% e CET de 10,6% vs. Banco B com juros de 9,5% e CET de 10,1% — mostrando qual realmente sai mais barato).
  - [ ] Checklist prático de 5 itens para exigir na planilha CET antes de assinar o contrato.
  - [ ] 5 FAQs integrados ao `GuideLayout` + CTA para `/`.

##### - [ ] Tarefa 7.2.4: Criar `src/pages/guias/portabilidade-financiamento-imobiliario.astro`
* **Rota:** `/guias/portabilidade-financiamento-imobiliario`
* **Tema:** *Portabilidade de Financiamento Imobiliário: quando vale a pena e passo a passo*
* **Tópicos Obrigatórios:**
  - [ ] O que é a portabilidade de crédito (Resolução CMN/Banco Central), o que pode mudar (taxa de juros e seguros) e o que NÃO muda (valor do saldo devedor e prazo máximo restante).
  - [ ] Custos envolvidos na migração: nova avaliação de engenharia e averbação no Cartório de Registro de Imóveis (cálculo do ponto de equilíbrio / *payback* em meses).
  - [ ] Tabela HTML com exemplo numérico de economia ao reduzir o CET de 11,5% a.a. para 9,5% a.a. em um saldo de R$ 320.000.
  - [ ] Passo a passo completo em 6 etapas (solicitar DED — Documento Descritivo de Crédito, cotar em outros bancos, contraproposta do banco atual e assinatura).
  - [ ] 5 FAQs integrados ao `GuideLayout` + CTA para `/`.

##### - [ ] Tarefa 7.2.5: Criar `src/pages/guias/custos-ocultos-compra-imovel.astro`
* **Rota:** `/guias/custos-ocultos-compra-imovel`
* **Tema:** *Seguros MIP e DFI, ITBI e Registro: os custos ocultos da compra do imóvel*
* **Tópicos Obrigatórios:**
  - [ ] Por que reservar de **4% a 6% do valor do imóvel** além da entrada para documentação e taxas iniciais.
  - [ ] Explicação detalhada de **ITBI** (Imposto de Transmissão de Bens Imóveis, alíquotas de 2% a 3% e desconto de 50% no 1º imóvel pelo SFH), **Escritura/Registro em Cartório** e **Tarifa de Avaliação Bancária**.
  - [ ] Explicação prática dos seguros obrigatórios mensais: **MIP** (Morte e Invalidez Permanente — cresce com a idade) e **DFI** (Danos Físicos ao Imóvel) e o direito à escolha de seguradora alternativa.
  - [ ] Tabela HTML de orçamento real para a compra de um imóvel de R$ 400.000 (Entrada 20% + ITBI + Registro + Avaliação + Mudança/Reforma básica).
  - [ ] 5 FAQs integrados ao `GuideLayout` + CTA para `/alugar-ou-financiar`.

* - [ ] **Critério de Aceite da Sprint 7:** Executar `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` e verificar que `/guias/index.html` e todas as 5 páginas `/guias/*/index.html` foram geradas em `dist/` e listadas em `dist/sitemap-0.xml`.

---

### - [ ] SPRINT 8: Nova Ferramenta — Calculadora Alugar vs. Financiar (`/alugar-ou-financiar`)

* **Objetivo da Sprint:** Implementar uma segunda ferramenta interativa 100% Client-Side genuinamente distinta — o **Simulador Alugar vs. Financiar** — com motor matemático testado via Vitest, gráfico SVG comparativo de patrimônio líquido e página completa no modelo "Tool + Guide".
* **Entregável Testável ao Final da Sprint:** Nova rota `/alugar-ou-financiar` funcionando em tempo real, 100% dos testes unitários passando (`npm run test`), build limpo (`npm run build`) e site com **15 páginas ricas** prontas para reenvio ao Google AdSense.

---

#### - [ ] História 8.1: Motor Matemático Alugar vs. Financiar 100% Client-Side + TDD (Vitest)
> **Como** comprador indeciso entre comprar um imóvel financiado ou morar de aluguel investindo a diferença, **quero** simular a evolução patrimonial dos dois cenários mês a mês **para** saber qual opção gera maior patrimônio líquido no horizonte desejado.

##### - [ ] Tarefa 8.1.1: Criar contrato imutável `src/lib/math/rentVsBuyTypes.ts`
* **Conteúdo Exato de `src/lib/math/rentVsBuyTypes.ts`:**
  ```typescript
  import type { AmortizationSystem } from './types';

  export interface RentVsBuyInput {
    propertyValue: number;             // Valor do imóvel (R$) - ex: 400000
    downPaymentPercent: number;        // Percentual de entrada (%) - ex: 20
    purchaseCostsPercent: number;      // Custos de compra ITBI + Cartório (%) - ex: 4
    annualInterestRate: number;        // Taxa efetiva anual do financiamento (%) - ex: 9.8
    loanTermMonths: number;            // Prazo do financiamento (meses) - ex: 360
    system: AmortizationSystem;        // 'SAC' | 'PRICE'
    monthlyRent: number;               // Valor do aluguel mensal inicial (R$) - ex: 2000
    annualRentAdjustment: number;      // Reajuste anual do aluguel / inflação (%) - ex: 5.0
    annualPropertyAppreciation: number;// Valorização anual estimada do imóvel (%) - ex: 5.0
    annualInvestmentReturn: number;    // Rendimento líquido anual dos investimentos (%) - ex: 9.5
    horizonYears: number;              // Horizonte de comparação (anos, 1 a 30) - ex: 15
  }

  export interface RentVsBuyMonthRow {
    month: number;
    buyInstallment: number;            // Prestação paga no mês (0 se já quitado)
    rentPaid: number;                  // Aluguel pago no mês (reajustado a cada 12 meses)
    propertyEstimatedValue: number;    // Valor de mercado estimado do imóvel no mês
    remainingLoanBalance: number;      // Saldo devedor restante no mês
    buyNetWorth: number;               // Patrimônio líquido comprando (imóvel - saldo + excedente investido se parcela < aluguel)
    rentNetWorth: number;              // Patrimônio líquido alugando (carteira investida acumulada)
  }

  export interface RentVsBuyResult {
    input: RentVsBuyInput;
    downPaymentAmount: number;
    purchaseCostsAmount: number;
    loanAmount: number;
    horizonMonths: number;
    finalBuyNetWorth: number;
    finalRentNetWorth: number;
    winner: 'BUY' | 'RENT' | 'TIE';
    netWorthDifference: number;        // Math.abs(finalBuyNetWorth - finalRentNetWorth)
    totalRentPaid: number;
    totalLoanPaid: number;
    breakEvenMonth: number | null;     // Primeiro mês em que buyNetWorth >= rentNetWorth (ou null se nunca ocorrer)
    schedule: RentVsBuyMonthRow[];
  }
  ```

##### - [ ] Tarefa 8.1.2: Implementar algoritmo puro `src/lib/math/rentVsBuy.ts`
* **Regras Matemáticas Determinísticas (`simulateRentVsBuy(input: RentVsBuyInput): RentVsBuyResult`):**
  - [ ] Calcular `downPaymentAmount = roundCurrency(input.propertyValue * (input.downPaymentPercent / 100))`, `purchaseCostsAmount = roundCurrency(input.propertyValue * (input.purchaseCostsPercent / 100))`, `loanAmount = roundCurrency(Math.max(0, input.propertyValue - downPaymentAmount))` e `horizonMonths = Math.max(12, Math.round(input.horizonYears) * 12)`.
  - [ ] Reutilizar `simulateSchedule(...)` de `src/lib/math/simulator.ts` (sem aportes extras) para obter a tabela mensal exata do financiamento (`loanSchedule`) para `loanAmount`, `annualInterestRate`, `loanTermMonths` e `system`.
  - [ ] Converter taxas anuais em taxas mensais equivalentes via `annualToMonthlyRate`: `monthlyAppreciation`, `monthlyInvestmentRate`.
  - [ ] Inicializar:
    * `currentPropertyValue = input.propertyValue`
    * `currentRent = input.monthlyRent`
    * `rentPortfolio = roundCurrency(downPaymentAmount + purchaseCostsAmount)` (quem aluga investe desde o dia 1 o dinheiro da entrada + custos de ITBI/registro que não gastou!)
    * `buySidePortfolio = 0` (se em algum mês a parcela ficar menor que o aluguel, ou após quitar o imóvel, quem comprou investe essa sobra mensal!)
  - [ ] Executar loop de `month = 1` até `horizonMonths`:
    * A cada início de novo ano (`month > 1 && (month - 1) % 12 === 0`), reajustar `currentRent = roundCurrency(currentRent * (1 + input.annualRentAdjustment / 100))`.
    * Atualizar valor do imóvel: `currentPropertyValue = roundCurrency(currentPropertyValue * (1 + monthlyAppreciation))`.
    * Render ambas as carteiras de investimento:
      * `rentPortfolio = roundCurrency(rentPortfolio * (1 + monthlyInvestmentRate))`
      * `buySidePortfolio = roundCurrency(buySidePortfolio * (1 + monthlyInvestmentRate))`
    * Obter prestação do mês (`buyInstallment = loanSchedule[month - 1]?.baseInstallment ?? 0`) e saldo devedor (`remainingLoanBalance = loanSchedule[month - 1]?.remainingBalance ?? 0`).
    * Calcular fluxo mensal diferencial (`diff = roundCurrency(buyInstallment - currentRent)`):
      * Se `diff > 0` (parcela > aluguel): quem aluga economiza `diff` e aporta em `rentPortfolio = roundCurrency(rentPortfolio + diff)`.
      * Se `diff < 0` (aluguel > parcela): quem comprou economiza `Math.abs(diff)` e aporta em `buySidePortfolio = roundCurrency(buySidePortfolio + Math.abs(diff))`.
    * Calcular patrimônios líquidos do mês:
      * `buyNetWorth = roundCurrency(currentPropertyValue - remainingLoanBalance + buySidePortfolio)`
      * `rentNetWorth = rentPortfolio`
    * Registrar `breakEvenMonth` na primeira vez em que `buyNetWorth >= rentNetWorth`.
    * Adicionar linha ao `schedule`.
  - [ ] Determinar `winner` (`'BUY'` se `finalBuyNetWorth > finalRentNetWorth + 1`, `'RENT'` se `finalRentNetWorth > finalBuyNetWorth + 1`, senão `'TIE'`) e retornar `RentVsBuyResult`.

##### - [ ] Tarefa 8.1.3: Criar suíte de testes unitários `src/lib/math/__tests__/rentVsBuy.test.ts`
* **Cenários de Teste Obrigatórios (Marcar após passar no Vitest):**
  - [ ] **Teste 1 (Entrada + Custos investidos no cenário Alugar):** Verificar que no mês 1 `rentNetWorth` já parte da entrada + ITBI/registro rendendo juros.
  - [ ] **Teste 2 (Aluguel barato + Rendimento alto favorece Alugar):** Imóvel de R$ 500.000, aluguel R$ 1.500, juros 11% a.a., investimento 12% a.a., valorização 3% a.a. em 10 anos -> `winner === 'RENT'`.
  - [ ] **Teste 3 (Aluguel caro + Valorização alta favorece Comprar):** Imóvel de R$ 350.000, aluguel R$ 3.500, juros 8% a.a., investimento 7% a.a., valorização 7% a.a. em 20 anos -> `winner === 'BUY'` e `breakEvenMonth !== null`.
  - [ ] **Teste 4 (Reajuste anual do aluguel):** Verificar que no mês 13 `rentPaid` sofreu exatamente o reajuste `annualRentAdjustment`.
  - [ ] **Teste 5 (Após quitação do financiamento):** Quando `horizonYears * 12 > loanTermMonths`, verificar que `buyInstallment === 0` e `remainingLoanBalance === 0` nos meses após a quitação.

* - [ ] **Critério de Aceite da História 8.1:** Executar `npm run test` e obter 100% de aprovação nas 2 suítes (`simulator.test.ts` + `rentVsBuy.test.ts`).

---

#### - [ ] História 8.2: Interface Interativa Preact + Gráfico SVG + Rota SEO `/alugar-ou-financiar`
> **Como** usuário, **quero** simular visualmente Alugar vs. Financiar com campos decimais fáceis de digitar, ver qual opção vence e acompanhar o gráfico de patrimônio líquido ao longo dos anos **para** tomar uma decisão embasada.

##### - [ ] Tarefa 8.2.1: Extrair/reutilizar `NumericInput` e implementar `src/components/rent-vs-buy/RentVsBuyForm.tsx`
* **Diretriz Anti-Alucinação:** Extrair o componente `NumericInput` de `InputForm.tsx` para `src/components/common/NumericInput.tsx` e reutilizá-lo em ambos os formulários (`InputForm.tsx` e `RentVsBuyForm.tsx`), garantindo suporte perfeito a `,` e `.` em todos os campos decimais sem duplicar código.
* **Itens de Implementação da Tarefa 8.2.1:**
  - [ ] Criar `src/components/common/NumericInput.tsx` e atualizar `InputForm.tsx` para importá-lo.
  - [ ] Criar `src/components/rent-vs-buy/RentVsBuyForm.tsx` com 2 blocos claros: **Dados da Compra/Financiamento** (`Valor do Imóvel`, `Entrada %`, `Custos de Compra ITBI/Registro %`, `Taxa de Juros % a.a.`, `Prazo em Meses`, `Sistema SAC/Price`, `Valorização Anual %`) e **Dados do Aluguel e Investimentos** (`Aluguel Mensal Inicial R$`, `Reajuste Anual do Aluguel %`, `Rendimento Líquido Anual %`, `Horizonte de Comparação em Anos`).

##### - [ ] Tarefa 8.2.2: Implementar `src/components/rent-vs-buy/RentVsBuySummary.tsx` e `src/components/rent-vs-buy/RentVsBuyChart.tsx`
* **Itens de Implementação da Tarefa 8.2.2:**
  - [ ] Criar `RentVsBuySummary.tsx`: Banner de veredito destacando qual opção venceu (`Comprar Financiado` vs. `Alugar e Investir`) e a diferença patrimonial (`formatBRL(result.netWorthDifference)`), além de 4 cards (Patrimônio Comprando, Patrimônio Alugando, Ponto de Equilíbrio / Break-even e Total Pago em Aluguel vs. Financiamento).
  - [ ] Criar `RentVsBuyChart.tsx`: Gráfico SVG puro zero-dependência (`viewBox="0 0 700 280"`) comparando a curva de evolução de `buyNetWorth` (verde esmeralda) vs. `rentNetWorth` (azul sky) do mês 1 ao `horizonMonths`.

##### - [ ] Tarefa 8.2.3: Implementar `src/components/rent-vs-buy/RentVsBuyContainer.tsx` e rota `src/pages/alugar-ou-financiar.astro`
* **Itens de Implementação da Tarefa 8.2.3:**
  - [ ] Criar `RentVsBuyContainer.tsx` gerenciando o estado inicial (`propertyValue: 400000`, `downPaymentPercent: 20`, `purchaseCostsPercent: 4`, `annualInterestRate: 9.8`, `loanTermMonths: 360`, `system: 'SAC'`, `monthlyRent: 2000`, `annualRentAdjustment: 5`, `annualPropertyAppreciation: 5`, `annualInvestmentReturn: 9.5`, `horizonYears: 15`) e integrando Form, Summary e Chart.
  - [ ] Criar `src/pages/alugar-ou-financiar.astro` com SEO dedicado (`title: 'Calculadora Alugar ou Financiar Imóvel: Qual Compensa Mais? (2026)'`, `canonicalPath: '/alugar-ou-financiar'`), `<RentVsBuyContainer client:load />`, artigo educativo completo (1.200+ palavras explicando custo de oportunidade, regra do 0,5% do aluguel, impacto do ITBI e valorização imobiliária + links para os guias de `/guias`) e 5 FAQs integrados ao JSON-LD.

---

#### - [ ] História 8.3: Auditoria Final de Produção e Preparação para Reenvio ao Google AdSense
> **Como** responsável pelo lançamento, **quero** validar todos os testes, tipos e as 15 URLs geradas no build **para** publicar na Cloudflare e reenviar o site ao Google AdSense com confiança.

##### - [ ] Tarefa 8.3.1: Executar Bateria Completa de Validação e Deploy
* **Checklist Obrigatório:**
  - [ ] `npx tsc --noEmit` concluído com código de saída `0`.
  - [ ] `npm run test` concluído com 100% de aprovação (`simulator.test.ts` + `rentVsBuy.test.ts`).
  - [ ] `$env:ASTRO_TELEMETRY_DISABLED='1'; npm run build` concluído com `15 page(s) built`.
  - [ ] Verificar em `dist/sitemap-0.xml` a presença de todas as 15 URLs (4 páginas de amortização + `/alugar-ou-financiar` + `/guias` + 5 guias + 4 institucionais).
  - [ ] Verificar que nenhum HTML em `dist/` contém caixas vazias `"Espaço reservado"`.
  - [ ] Realizar `git commit` e `git push origin main` para deploy automático no Cloudflare Pages.

---

## 4. Guia de Deploy no Cloudflare Pages e Pós-Implementação

- [x] 1. Subir o repositório para o GitHub (`Weslley-S/amortiza-certo`).
- [x] 2. Criar projeto no **Cloudflare Pages** conectado ao GitHub (`npm run build`, output `dist`, `NODE_VERSION = 20`).
- [x] 3. Vincular o domínio `amortizacerto.com.br` no Registro.br apontando os nameservers para a Cloudflare.
- [x] 4. Atualizar domínio definitivo em `astro.config.mjs`, `public/robots.txt`, `BaseLayout.astro`, `SeoMeta.astro`, `contato.astro` e ID do AdSense (`ca-pub-2368145066138428`) em `public/ads.txt` e `BaseLayout.astro`.
- [ ] 5. Após concluir as Sprints 6, 7 e 8 e publicar no Cloudflare Pages, solicitar indexação das novas rotas (`/guias`, `/guias/*` e `/alugar-ou-financiar`) no **Google Search Console**.
- [ ] 6. Confirmar a indexação das páginas no Google e clicar em **Solicitar revisão** novamente no painel do **Google AdSense**.
- [ ] 7. Após aprovação do AdSense, ativar `enabled={true}` (com os blocos reais do AdSense) no componente `AdSlot.astro`.

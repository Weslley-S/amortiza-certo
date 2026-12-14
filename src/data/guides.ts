export interface GuideMeta {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  readingMinutes: number;
  publishedDate: string;
}

export const GUIDES: GuideMeta[] = [
  {
    slug: 'amortizar-ou-investir',
    href: '/guias/amortizar-ou-investir',
    title: 'Amortizar o Financiamento ou Investir no Tesouro Selic e CDB?',
    description:
      'Entenda a regra do CET vs. rentabilidade líquida de IR, veja simulações com R$ 50 mil e descubra quando vale mais a pena quitar o imóvel ou investir.',
    category: 'Estratégia',
    readingMinutes: 8,
    publishedDate: '2026-12-05',
  },
  {
    slug: 'tr-ipca-ou-poupanca',
    href: '/guias/tr-ipca-ou-poupanca',
    title: 'TR, IPCA ou Poupança: Qual Indexador Escolher no Financiamento?',
    description:
      'Compare os riscos, a previsibilidade das parcelas e o impacto real da correção monetária no saldo devedor em cenários de inflação e Selic.',
    category: 'Taxas e Índices',
    readingMinutes: 8,
    publishedDate: '2026-12-05',
  },
  {
    slug: 'o-que-e-cet-financiamento',
    href: '/guias/o-que-e-cet-financiamento',
    title: 'O que é CET (Custo Efetivo Total) e Como Comparar Bancos',
    description:
      'Aprenda a ler o CET, identificar seguros MIP/DFI e tarifas administrativas embutidas e comparar propostas reais de crédito imobiliário.',
    category: 'Taxas e Índices',
    readingMinutes: 7,
    publishedDate: '2026-12-05',
  },
  {
    slug: 'portabilidade-financiamento-imobiliario',
    href: '/guias/portabilidade-financiamento-imobiliario',
    title: 'Portabilidade de Financiamento Imobiliário: Quando Vale a Pena e Passo a Passo',
    description:
      'Saiba como transferir sua dívida para um banco com juros menores, quais custos de cartório existem e como calcular o payback da troca.',
    category: 'Estratégia',
    readingMinutes: 8,
    publishedDate: '2026-12-05',
  },
  {
    slug: 'custos-ocultos-compra-imovel',
    href: '/guias/custos-ocultos-compra-imovel',
    title: 'Seguros MIP e DFI, ITBI e Registro: Os Custos Ocultos da Compra do Imóvel',
    description:
      'Planeje seu orçamento além da entrada: entenda quanto reservar para ITBI, cartório, avaliação bancária e seguros obrigatórios do contrato.',
    category: 'Custos',
    readingMinutes: 8,
    publishedDate: '2026-12-05',
  },
];

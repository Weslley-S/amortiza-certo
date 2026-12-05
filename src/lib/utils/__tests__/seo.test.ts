import { describe, expect, it } from 'vitest';
import { buildCanonicalUrl, normalizeRoutePath } from '../seo';

describe('Utilitários de SEO e Normalização Canônica', () => {
  it('preserva apenas a barra da rota raiz', () => {
    expect(normalizeRoutePath('/')).toBe('/');
    expect(normalizeRoutePath('/index.html')).toBe('/');
    expect(buildCanonicalUrl('/')).toBe('https://amortizacerto.com.br/');
  });

  it('remove barra final, sufixos .html e query strings em subpáginas', () => {
    expect(normalizeRoutePath('/tabela-sac-vs-price/')).toBe('/tabela-sac-vs-price');
    expect(normalizeRoutePath('/tabela-sac-vs-price.html')).toBe('/tabela-sac-vs-price');
    expect(normalizeRoutePath('/tabela-sac-vs-price/index.html')).toBe('/tabela-sac-vs-price');
    expect(normalizeRoutePath('/amortizar-com-fgts/?v=300000&s=SAC')).toBe('/amortizar-com-fgts');
    expect(buildCanonicalUrl('/sobre/')).toBe('https://amortizacerto.com.br/sobre');
  });
});

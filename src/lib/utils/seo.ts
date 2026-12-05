export const SITE_URL = 'https://amortizacerto.com.br';
export const SITE_BRAND = 'Amortiza Certo';
export const SITE_FULL_NAME = 'Amortiza Certo — Calculadora de Amortização';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export type SchemaPageType = 'home' | 'calculator' | 'about' | 'contact' | 'legal' | 'none';

/**
 * Normaliza caminhos internos garantindo barra inicial e removendo
 * barra final (exceto na raiz '/'), sufixo '.html', query strings e hashes.
 */
export function normalizeRoutePath(rawPath: string): string {
  const withoutQueryOrHash = rawPath.split(/[?#]/)[0] ?? '/';
  let path = withoutQueryOrHash.trim();

  if (!path.startsWith('/')) {
    path = `/${path}`;
  }

  // Colapsa barras duplicadas acidentais
  path = path.replace(/\/{2,}/g, '/');

  // Remove sufixo /index.html ou .html
  if (path === '/index.html') {
    return '/';
  }
  if (path.endsWith('/index.html')) {
    path = path.slice(0, -'/index.html'.length) || '/';
  } else if (path.endsWith('.html')) {
    path = path.slice(0, -'.html'.length) || '/';
  }

  // Remove barra final em subpáginas, preservando apenas '/' na raiz
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  return path;
}

/**
 * Constrói a URL canônica absoluta estritamente alinhada com `trailingSlash: 'never'`.
 */
export function buildCanonicalUrl(
  canonicalPath: string,
  siteBase: URL | string = SITE_URL,
): string {
  const baseOrigin =
    typeof siteBase === 'string'
      ? new URL(siteBase).origin
      : siteBase.origin;

  const normalizedPath = normalizeRoutePath(canonicalPath);
  return `${baseOrigin}${normalizedPath}`;
}

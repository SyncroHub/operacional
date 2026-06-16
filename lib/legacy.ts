import fs from "node:fs";
import path from "node:path";

const LEGACY_DIR = path.join(process.cwd(), "legacy");

export type LegacySection = {
  /** raw HTML to mount (body markup chunk) */
  html?: string;
  /** inline JS to evaluate (from an inline <script> block) */
  script?: string;
  /** external script URL (from <script src="…">), already rewritten to a public path */
  src?: string;
};

export type LegacyPage = {
  /** concatenated contents of every inline <style> block */
  css: string;
  /** external stylesheet hrefs (<link rel="stylesheet">), rewritten to public paths */
  stylesheets: string[];
  /** ordered body sections: markup chunks, inline scripts and external <script src> */
  sections: LegacySection[];
};

// Páginas do parceiro navegam entre si por nome de arquivo .html. Mapeamos cada
// arquivo para a rota Next equivalente. As `redirects()` do next.config cobrem a
// navegação feita via JS externo; aqui reescrevemos os hrefs do markup.
const HTML_HREF_MAP: Record<string, string> = {
  "login.html": "/login",
  "painel.html": "/dashboard",
  "pdv.html": "/vendas",
  "vendas.html": "/vendas",
  "admin.html": "/admin",
  "cotas.html": "/cotas",
  // o protótipo do parceiro ainda referencia o nome antigo em alguns lugares
  "administrativovendas.html": "/admin",
};

function rewriteHtmlHrefs(html: string): string {
  return html.replace(/href="([^"]+\.html)"/g, (_m, file) => {
    const mapped = HTML_HREF_MAP[file];
    return mapped ? `href="${mapped}"` : _m;
  });
}

/**
 * Turn a path referenced from the original single-folder prototype into a path
 * served by Next from `public/`. Absolute URLs (Google Fonts) and already
 * root-relative paths are left untouched; relative paths like
 * `assets/js/admin/init.js` or `fisfl-data.js` become `/assets/...` / `/…`.
 */
function toPublicPath(p: string): string {
  if (/^https?:\/\//i.test(p) || p.startsWith("/")) return p;
  return "/" + p.replace(/^\.?\//, "");
}

function getAttr(attrs: string, name: string): string | undefined {
  const m = attrs.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, "i"));
  return m ? m[1] : undefined;
}

/**
 * Split a partner HTML page into the pieces Next needs to re-mount it:
 *   - css         : inline <style> contents (the modular pages keep CSS external)
 *   - stylesheets : external <link rel="stylesheet"> hrefs (rewritten to /assets/…)
 *   - sections    : ordered [html chunk | inline <script> | external <script src>]
 *
 * The partner build is multi-file: each page links ~15 stylesheets and loads its
 * behaviour from ~14–18 external <script src> modules in a fixed order, plus a
 * couple of self-contained inline scripts (login/cotas). We preserve that order
 * so the modules execute exactly as they do when the HTML is opened directly.
 */
export function loadLegacyPage(filename: string): LegacyPage {
  const raw = fs.readFileSync(path.join(LEGACY_DIR, filename), "utf8");

  // Inline <style> blocks (rare in the modular build, kept for compatibility).
  const cssChunks: string[] = [];
  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let sm: RegExpExecArray | null;
  while ((sm = styleRe.exec(raw))) cssChunks.push(sm[1]);
  const css = cssChunks.join("\n");

  // External stylesheets, in document order.
  const stylesheets: string[] = [];
  const linkRe = /<link\b([^>]*)>/gi;
  let lm: RegExpExecArray | null;
  while ((lm = linkRe.exec(raw))) {
    const attrs = lm[1];
    if (!/rel\s*=\s*["']stylesheet["']/i.test(attrs)) continue;
    const href = getAttr(attrs, "href");
    if (href) stylesheets.push(toPublicPath(href));
  }

  // Walk the <body>, emitting markup chunks and script tags (inline or src) in order.
  const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyInner = bodyMatch ? bodyMatch[1] : "";

  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  const sections: LegacySection[] = [];
  let cursor = 0;
  let scm: RegExpExecArray | null;
  while ((scm = scriptRe.exec(bodyInner))) {
    const htmlChunk = bodyInner.slice(cursor, scm.index).trim();
    if (htmlChunk) sections.push({ html: rewriteHtmlHrefs(htmlChunk) });

    const attrs = scm[1];
    const src = getAttr(attrs, "src");
    if (src) {
      sections.push({ src: toPublicPath(src) });
    } else if (scm[2].trim()) {
      sections.push({ script: scm[2] });
    }
    cursor = scm.index + scm[0].length;
  }
  const tail = bodyInner.slice(cursor).trim();
  if (tail) sections.push({ html: rewriteHtmlHrefs(tail) });

  return { css, stylesheets, sections };
}

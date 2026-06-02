import fs from "node:fs";
import path from "node:path";

const LEGACY_DIR = path.join(process.cwd(), "legacy");

export type LegacySection = { html?: string; script: string };

export type LegacyPage = {
  css: string;
  sections: LegacySection[];
};

// Mapping de arquivos HTML legados para rotas Next.js
const HTML_HREF_MAP: Record<string, string> = {
  "login.html": "/login",
  "dashboard.html": "/dashboard",
  "pessoa.html": "/pessoa",
  "produto.html": "/produto",
  "compras.html": "/compras",
  "balanco.html": "/balanco",
  "relatorios.html": "/relatorios",
  "configuracoes.html": "/configuracoes",
  "usuarios.html": "/usuarios",
  "perfil.html": "/perfil",
  "analise.html": "/analise",
  "auditlog.html": "/auditlog",
  "rule_builder.html": "/regras",
};

function rewriteHtmlHrefs(html: string): string {
  return html.replace(/href="([^"]+\.html)"/g, (_m, file) => {
    const mapped = HTML_HREF_MAP[file];
    return mapped ? `href="${mapped}"` : _m;
  });
}

/**
 * Reescreve navegação client-side dos scripts legados:
 * - window.location.href / replace para usar __nextNav / __nextReplace
 * - literais .html → rota Next.js
 * - const/let → var (evita SyntaxError ao remontar a mesma página após nav SPA)
 */
function rewriteNavigation(js: string): string {
  let out = js
    .replace(
      /window\.location\.replace\(\s*([^)]*?)\s*\)/g,
      (_m, expr) => `__nextReplace(${expr})`
    )
    .replace(
      /window\.location\.href\s*=\s*([^;\n,\)\}]+)/g,
      (_m, expr) => `__nextNav(${expr.trimEnd()})`
    );
  // literais .html → rotas
  for (const [file, route] of Object.entries(HTML_HREF_MAP)) {
    const safe = file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(['"])${safe}\\1`, "g"), `$1${route}$1`);
  }
  // const/let → var
  return out.replace(/\bconst\b/g, "var").replace(/\blet\b/g, "var");
}

/**
 * Divide uma página HTML em CSS (todos os <style>) e seções alternando
 * blocos de HTML do <body> com blocos <script>. Esse formato preserva a
 * ordem original do DOM mesmo quando há HTML extra entre scripts.
 */
export function loadLegacyPage(filename: string): LegacyPage {
  const raw = fs.readFileSync(path.join(LEGACY_DIR, filename), "utf8");

  const cssChunks: string[] = [];
  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let m: RegExpExecArray | null;
  while ((m = styleRe.exec(raw))) cssChunks.push(m[1]);
  const css = cssChunks.join("\n");

  const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyInner = bodyMatch ? bodyMatch[1] : "";

  const scriptRe = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const sections: LegacySection[] = [];
  let cursor = 0;
  let sm: RegExpExecArray | null;
  while ((sm = scriptRe.exec(bodyInner))) {
    const htmlChunk = bodyInner.slice(cursor, sm.index).trim();
    const scriptChunk = rewriteNavigation(sm[1]);
    sections.push({
      html: htmlChunk ? rewriteHtmlHrefs(htmlChunk) : undefined,
      script: scriptChunk,
    });
    cursor = sm.index + sm[0].length;
  }
  const tail = bodyInner.slice(cursor).trim();
  if (tail) sections.push({ html: rewriteHtmlHrefs(tail), script: "" });

  return { css, sections };
}

"use client";

import { useEffect, useRef } from "react";

type Section = {
  /** raw HTML to mount before scripts run */
  html?: string;
  /** raw inline JS to evaluate, in document order */
  script?: string;
  /** external script URL to load, in document order */
  src?: string;
};

type Props = {
  /** inline CSS (concatenated <style> blocks) */
  css: string;
  /** external stylesheet hrefs to inject as <link> */
  stylesheets?: string[];
  /**
   * Ordered page sections. All `html` chunks are mounted first (so the DOM is
   * complete), then scripts run in their original order: external `src` modules
   * are loaded sequentially (awaiting onload) and inline `script` blocks are
   * evaluated, mirroring how a browser executes the standalone HTML file.
   */
  sections: Section[];
};

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false; // preserve execution order
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Falha ao carregar script: ${src}`));
    document.body.appendChild(el);
  });
}

/**
 * Mounts a partner HTML+CSS+JS page inside a Next.js client component.
 *
 * The partner build is imperative DOM code split across external modules, so we
 * preserve the body markup verbatim, inject the stylesheets, then execute the
 * scripts in order. Cross-page navigation in the partner code uses
 * `location.href = 'x.html'`, which the next.config redirects map onto Next
 * routes — every page transition is a full document load, so the scripts only
 * ever run once per mount and there is no global-redeclaration hazard.
 */
export default function HtmlPage({ css, stylesheets, sections }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ranRef = useRef(false);

  useEffect(() => {
    // Guard against StrictMode's double-invocation in development.
    if (ranRef.current) return;
    ranRef.current = true;

    const run = async () => {
      const root = rootRef.current;
      if (!root) return;

      // Mount every HTML chunk first so all DOM nodes exist before scripts run.
      for (const section of sections) {
        if (section.html) {
          const wrap = document.createElement("div");
          wrap.style.display = "contents";
          wrap.innerHTML = section.html;
          root.appendChild(wrap);
        }
      }

      // Run scripts in original order: external modules awaited, inline evaluated.
      for (const section of sections) {
        if (section.src) {
          await loadExternalScript(section.src);
        } else if (section.script && section.script.trim()) {
          const el = document.createElement("script");
          el.textContent = section.script;
          document.body.appendChild(el);
        }
      }
    };

    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {stylesheets?.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div ref={rootRef} />
    </>
  );
}

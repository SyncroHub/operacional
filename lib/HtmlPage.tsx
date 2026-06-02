"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type Section = {
  html?: string;
  script: string;
};

type DataUrl = {
  url: string;
  pick?: string;
};

type Props = {
  css: string;
  sections: Section[];
  /**
   * Globais carregados a partir de URLs JSON (relativos à raiz do site).
   * Ex.: { __USERS: { url: "/data/auth-users.json", pick: "usuarios" } }
   * São anexados a `window[key]` antes dos scripts rodarem.
   */
  dataUrls?: Record<string, DataUrl>;
  /** Constantes estáticas anexadas em `window` após os globais carregados. */
  staticGlobals?: Record<string, unknown>;
};

function pickPath(obj: any, p?: string) {
  if (!p) return obj;
  return p.split(".").reduce((acc, k) => (acc == null ? acc : acc[k]), obj);
}

/**
 * Monta uma página HTML legada (CSS + body + scripts) dentro de um componente
 * Next.js. O script combinado é executado uma única vez após o DOM ser anexado;
 * navegação interna é reescrita via __nextNav/__nextReplace para usar o router
 * em vez de window.location.
 */
export default function HtmlPage({ css, sections, dataUrls, staticGlobals }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ranRef = useRef(false);
  const router = useRouter();

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    const run = async () => {
      const fetched: Record<string, unknown> = {};
      if (dataUrls) {
        const entries = Object.entries(dataUrls);
        const results = await Promise.all(
          entries.map(async ([_, d]) => {
            try {
              const r = await fetch(d.url);
              if (!r.ok) return null;
              const j = await r.json();
              return pickPath(j, d.pick);
            } catch {
              return null;
            }
          })
        );
        entries.forEach(([k], i) => {
          fetched[k] = results[i];
        });
      }

      const root = rootRef.current;
      if (!root) return;

      const allGlobals = { ...fetched, ...(staticGlobals || {}) };
      for (const [k, v] of Object.entries(allGlobals)) {
        (window as any)[k] = v;
      }

      (window as any).__nextNav = (p: string) => router.push(p);
      (window as any).__nextReplace = (p: string) => router.replace(p);
      (window as any).__API_BASE =
        (process.env.NEXT_PUBLIC_API_BASE_URL as string) || "";

      // Monta primeiro todo o HTML para garantir que todo o DOM exista
      // antes dos scripts rodarem.
      for (const section of sections) {
        if (section.html) {
          const wrap = document.createElement("div");
          wrap.style.display = "contents";
          wrap.innerHTML = section.html;
          root.appendChild(wrap);
        }
      }

      const combined = sections
        .map((s) => s.script)
        .filter((s) => s.trim())
        .join("\n");
      if (combined.trim()) {
        const el = document.createElement("script");
        el.textContent = combined;
        document.head.appendChild(el);
        document.head.removeChild(el);
      }
    };

    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div ref={rootRef} />
    </>
  );
}

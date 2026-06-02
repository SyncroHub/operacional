import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Configurações" };

export default function ConfiguracoesPage() {
  const { css, sections } = loadLegacyPage("configuracoes.html");
  return <HtmlPage css={css} sections={sections} />;
}

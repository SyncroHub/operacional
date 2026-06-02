import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Relatórios" };

export default function RelatoriosPage() {
  const { css, sections } = loadLegacyPage("relatorios.html");
  return <HtmlPage css={css} sections={sections} />;
}

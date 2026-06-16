import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Relatórios" };

export default function RelatoriosPage() {
  const { css, stylesheets, sections } = loadLegacyPage("admin.html");
  return <HtmlPage css={css} stylesheets={stylesheets} sections={sections} />;
}

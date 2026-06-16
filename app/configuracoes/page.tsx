import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Configurações" };

export default function ConfiguracoesPage() {
  const { css, stylesheets, sections } = loadLegacyPage("admin.html");
  return <HtmlPage css={css} stylesheets={stylesheets} sections={sections} />;
}

import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Análise" };

export default function AnalisePage() {
  const { css, sections } = loadLegacyPage("analise.html");
  return <HtmlPage css={css} sections={sections} />;
}

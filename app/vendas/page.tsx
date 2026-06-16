import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "CNS Online — PDV" };

export default function VendasPage() {
  const { css, stylesheets, sections } = loadLegacyPage("vendas.html");
  return <HtmlPage css={css} stylesheets={stylesheets} sections={sections} />;
}

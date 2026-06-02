import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Compras" };

export default function ComprasPage() {
  const { css, sections } = loadLegacyPage("compras.html");
  return <HtmlPage css={css} sections={sections} />;
}

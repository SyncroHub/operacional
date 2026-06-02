import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Balanço" };

export default function BalancoPage() {
  const { css, sections } = loadLegacyPage("balanco.html");
  return <HtmlPage css={css} sections={sections} />;
}

import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Pessoas" };

export default function PessoaPage() {
  const { css, sections } = loadLegacyPage("pessoa.html");
  return <HtmlPage css={css} sections={sections} />;
}

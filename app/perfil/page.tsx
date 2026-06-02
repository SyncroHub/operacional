import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Perfil" };

export default function PerfilPage() {
  const { css, sections } = loadLegacyPage("perfil.html");
  return <HtmlPage css={css} sections={sections} />;
}

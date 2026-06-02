import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Usuários" };

export default function UsuariosPage() {
  const { css, sections } = loadLegacyPage("usuarios.html");
  return <HtmlPage css={css} sections={sections} />;
}

import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Entrar" };

export default function LoginPage() {
  const { css, sections } = loadLegacyPage("login.html");
  return <HtmlPage css={css} sections={sections} />;
}

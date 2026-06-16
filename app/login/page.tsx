import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "CNS Online — Entrar" };

export default function LoginPage() {
  const { css, stylesheets, sections } = loadLegacyPage("login.html");
  return <HtmlPage css={css} stylesheets={stylesheets} sections={sections} />;
}

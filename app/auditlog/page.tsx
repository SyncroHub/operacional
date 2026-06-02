import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Auditoria" };

export default function AuditLogPage() {
  const { css, sections } = loadLegacyPage("auditlog.html");
  return <HtmlPage css={css} sections={sections} />;
}

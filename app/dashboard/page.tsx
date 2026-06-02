import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Dashboard" };

export default function DashboardPage() {
  const { css, sections } = loadLegacyPage("dashboard.html");
  return <HtmlPage css={css} sections={sections} />;
}

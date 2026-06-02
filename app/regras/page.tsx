import { loadLegacyPage } from "@/lib/legacy";
import HtmlPage from "@/lib/HtmlPage";

export const metadata = { title: "SyncroHUB — Rule Builder" };

export default function RegrasPage() {
  const { css, sections } = loadLegacyPage("rule_builder.html");
  return <HtmlPage css={css} sections={sections} />;
}

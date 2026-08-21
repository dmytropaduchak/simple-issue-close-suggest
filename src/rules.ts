export type Severity = "high" | "medium" | "low";
export type Finding = {
  ruleId: string;
  severity: Severity;
  title: string;
  detail: string;
  file: string;
  line?: number;
};

export function scan(title: string, body: string): Finding[] {
  const text = `${title}\n${body || ""}`;
  const ids = new Set<string>();
  for (const m of text.matchAll(/\b(?:fixes|closes|resolves)\s+#(\d+)\b/gi)) ids.add(m[1]);
  for (const m of text.matchAll(/#(\d+)\b/g)) ids.add(m[1]);
  if (!ids.size) {
    return [{
      ruleId: "no-issue-ref",
      severity: "low",
      title: "No issue reference found — consider linking fixes #N",
      detail: "Add Fixes #123 in the PR body if this closes work",
      file: "pull_request",
    }];
  }
  return [{
    ruleId: "issue-refs",
    severity: "low",
    title: `Issues referenced: ${[...ids].map((n) => "#" + n).join(", ")}`,
    detail: "Confirm these should close when the PR merges",
    file: "pull_request",
  }];
}

export type CardGovernanceState = "normal" | "cautious" | "guarded" | "blocked";

export function deriveCardGovernanceState(input: {
  llmBlockedCount: number;
  reviewRequiredCount: number;
  cautionFlagCount: number;
}) : CardGovernanceState {
  if ((input.llmBlockedCount ?? 0) >= 1) return "blocked";
  if ((input.reviewRequiredCount ?? 0) >= 1) return "guarded";
  if ((input.cautionFlagCount ?? 0) >= 1) return "cautious";
  return "normal";
}

export function cardStateAllowsExecution(state: CardGovernanceState) {
  if (state === "blocked") return false;
  if (state === "guarded") return false;
  return true;
}

export function mutatePostureFromCardState(basePosture?: string | null, state: CardGovernanceState = "normal") {
  const posture = basePosture ?? "unknown";

  if (state === "blocked") return "unstable";
  if (state === "guarded") return "degraded";
  if (state === "cautious") return posture === "stable" ? "degraded" : posture;

  return posture;
}

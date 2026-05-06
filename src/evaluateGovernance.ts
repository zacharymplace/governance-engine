import type { GovernanceOutput } from "./types/GovernanceTypes.js";

export type GovernanceInput = {
  llmBlockedCount: number;
  reviewRequiredCount: number;
  cautionFlagCount: number;
  topLearningSupport: number;
  currentPolicyMode: string;
};

// GovernanceOutput moved to shared types
/*
  state: "normal" | "cautious" | "guarded" | "blocked";
  effectiveSafeToAct: boolean;
  effectiveSystemPosture: string;
  recommendedPolicyMode: string;
  reasons: string[];
*/

export function evaluateGovernance(input: GovernanceInput): GovernanceOutput {
  const {
    llmBlockedCount,
    reviewRequiredCount,
    cautionFlagCount,
    topLearningSupport,
    currentPolicyMode
  } = input;

  const reasons: string[] = [];

  let state: GovernanceOutput["state"] = "normal";
  let effectiveSafeToAct = true;
  let effectiveSystemPosture = "stable";
  let recommendedPolicyMode = currentPolicyMode;

  // --- BASE ESCALATION LOGIC ---

  if (llmBlockedCount > 0) {
    state = "blocked";
    effectiveSafeToAct = false;
    effectiveSystemPosture = "unstable";
    reasons.push("llm_block_present");
  }

  else if (reviewRequiredCount > 0) {
    state = "guarded";
    effectiveSafeToAct = false;
    effectiveSystemPosture = "degraded";
    reasons.push("review_required_present");
  }

  else if (cautionFlagCount > 0) {
    state = "cautious";
    effectiveSafeToAct = true;
    effectiveSystemPosture = "degraded";
    reasons.push("caution_flags_present");
  }

  // --- LEARNING-DRIVEN ESCALATION ---

  if (topLearningSupport < 0) {
    reasons.push("learning_negative_signal");

    if (state === "normal") {
      state = "cautious";
      reasons.push("learning_negative_soft");
    } else if (state === "cautious") {
      state = "guarded";
      effectiveSafeToAct = false;
      reasons.push("learning_negative_escalation");
    }
  }

  // --- POLICY SHIFT ---

  if (state === "guarded" || state === "blocked") {
    if (currentPolicyMode !== "defensive") {
      recommendedPolicyMode = "defensive";
      reasons.push("policy_shift_to_defensive");
    }
  }

  return {
    state,
    effectiveSafeToAct,
    effectiveSystemPosture,
    recommendedPolicyMode,
    reasons
  };
}

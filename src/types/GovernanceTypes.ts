export type GovernanceState = "normal" | "cautious" | "guarded" | "blocked";

export type GovernanceOutput = {
  state: GovernanceState;
  effectiveSafeToAct: boolean;
  effectiveSystemPosture: string;
  recommendedPolicyMode: string;
  reasons: string[];
};

export type PortfolioPressureOutput = {
  reviewRequiredExposure: number;
  cautionExposure: number;
  negativeLearningPressure: number;
  escalationState: GovernanceState;
  reasons: string[];
};

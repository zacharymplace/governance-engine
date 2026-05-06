import type { PortfolioPressureOutput } from "./types/GovernanceTypes.js";

export type PortfolioPressureInput = {
  fights: Array<{
    adjustedUnitSize?: number;
    reviewRequired?: boolean;
    cautionFlag?: boolean;
    disagreementLearningSupport?: number;
  }>;
};

// PortfolioPressureOutput moved to shared types
/*
  reviewRequiredExposure: number;
  cautionExposure: number;
  negativeLearningPressure: number;
  escalationState: "normal" | "cautious" | "guarded" | "blocked";
  reasons: string[];
*/

export function evaluatePortfolioPressure(
  input: PortfolioPressureInput
): PortfolioPressureOutput {
  const fights = input.fights ?? [];

  const reviewRequiredExposure = Number(
    fights
      .filter((f) => Boolean(f.reviewRequired))
      .reduce((sum, f) => sum + Number(f.adjustedUnitSize ?? 0), 0)
      .toFixed(2)
  );

  const cautionExposure = Number(
    fights
      .filter((f) => Boolean(f.cautionFlag))
      .reduce((sum, f) => sum + Number(f.adjustedUnitSize ?? 0), 0)
      .toFixed(2)
  );

  const negativeLearningPressure = Number(
    fights
      .reduce((sum, f) => {
        const support = Number(f.disagreementLearningSupport ?? 0);
        return sum + (support < 0 ? Math.abs(support) : 0);
      }, 0)
      .toFixed(2)
  );

  let escalationState: PortfolioPressureOutput["escalationState"] = "normal";
  const reasons: string[] = [];

  if (cautionExposure >= 0.9) {
    escalationState = "cautious";
    reasons.push("portfolio_caution_exposure_high");
  }

  if (reviewRequiredExposure >= 0.5) {
    escalationState = "guarded";
    reasons.push("portfolio_review_exposure_high");
  }

  if (reviewRequiredExposure >= 0.9 || negativeLearningPressure >= 1.5) {
    escalationState = "blocked";
    if (reviewRequiredExposure >= 0.9) reasons.push("portfolio_review_exposure_critical");
    if (negativeLearningPressure >= 1.5) reasons.push("portfolio_negative_learning_pressure_high");
  }

  return {
    reviewRequiredExposure,
    cautionExposure,
    negativeLearningPressure,
    escalationState,
    reasons
  };
}

import { evaluateGovernance } from "../governance/evaluateGovernance.js";
import { evaluatePortfolioPressure } from "../governance/evaluatePortfolioPressure.js";

const rank = { normal: 0, cautious: 1, guarded: 2, blocked: 3 } as const;

const scenarios = [
  {
    name: "base_cautious_but_pressure_guarded",
    governanceInput: {
      llmBlockedCount: 0,
      reviewRequiredCount: 0,
      cautionFlagCount: 1,
      topLearningSupport: 0,
      currentPolicyMode: "balanced"
    },
    fights: [
      {
        adjustedUnitSize: 0.55,
        reviewRequired: true,
        cautionFlag: true,
        disagreementLearningSupport: -1
      }
    ],
    expectedFinalState: "guarded",
    expectedEffectivePolicyMode: "defensive"
  },
  {
    name: "base_guarded_and_pressure_blocked",
    governanceInput: {
      llmBlockedCount: 0,
      reviewRequiredCount: 1,
      cautionFlagCount: 0,
      topLearningSupport: -1,
      currentPolicyMode: "balanced"
    },
    fights: [
      {
        adjustedUnitSize: 0.55,
        reviewRequired: true,
        cautionFlag: true,
        disagreementLearningSupport: -1
      },
      {
        adjustedUnitSize: 0.4,
        reviewRequired: true,
        cautionFlag: true,
        disagreementLearningSupport: -0.6
      }
    ],
    expectedFinalState: "blocked",
    expectedEffectivePolicyMode: "defensive"
  }
];

let failed = false;

for (const scenario of scenarios) {
  const g = evaluateGovernance(scenario.governanceInput);
  const p = evaluatePortfolioPressure({ fights: scenario.fights });

  const finalState =
    rank[p.escalationState] > rank[g.state] ? p.escalationState : g.state;

  const finalPolicy =
    finalState === "guarded" || finalState === "blocked"
      ? "defensive"
      : g.recommendedPolicyMode;

  const ok =
    finalState === scenario.expectedFinalState &&
    finalPolicy === scenario.expectedEffectivePolicyMode;

  console.log(`\nIntegrated Scenario: ${scenario.name}`);
  console.log("Governance:", g);
  console.log("Pressure:", p);
  console.log("Final State:", finalState);
  console.log("Final Policy:", finalPolicy);
  console.log("Expected State:", scenario.expectedFinalState);
  console.log("Expected Policy:", scenario.expectedEffectivePolicyMode);
  console.log("PASS:", ok);

  if (!ok) failed = true;
}

if (failed) process.exit(1);

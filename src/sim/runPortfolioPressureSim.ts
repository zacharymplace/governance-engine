import { evaluatePortfolioPressure } from "../governance/evaluatePortfolioPressure.js";
import { portfolioPressureScenarios } from "./portfolioPressureScenarios.js";

let failed = false;

for (const scenario of portfolioPressureScenarios) {
  const result = evaluatePortfolioPressure({
    fights: scenario.fights
  });

  const ok =
    result.escalationState === scenario.expected.escalationState &&
    result.reviewRequiredExposure === scenario.expected.reviewRequiredExposure &&
    result.cautionExposure === scenario.expected.cautionExposure &&
    result.negativeLearningPressure === scenario.expected.negativeLearningPressure;

  console.log(`\nPortfolio Scenario: ${scenario.name}`);
  console.log("Result:", result);
  console.log("Expected:", scenario.expected);
  console.log("PASS:", ok);

  if (!ok) failed = true;
}

if (failed) process.exit(1);

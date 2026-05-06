import { evaluateGovernance } from "../governance/evaluateGovernance.js";
import { governanceScenarios } from "./governanceScenarios.js";

let failed = false;

for (const scenario of governanceScenarios) {
  const result = evaluateGovernance(scenario.input);

  const ok =
    result.state === scenario.expected.state &&
    result.effectiveSafeToAct === scenario.expected.effectiveSafeToAct &&
    result.recommendedPolicyMode === scenario.expected.recommendedPolicyMode;

  console.log(`\nScenario: ${scenario.name}`);
  console.log("Input:", scenario.input);
  console.log("Result:", result);
  console.log("Expected:", scenario.expected);
  console.log("PASS:", ok);

  if (!ok) failed = true;
}

if (failed) {
  process.exit(1);
}

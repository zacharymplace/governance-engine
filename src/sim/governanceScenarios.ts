export const governanceScenarios = [
  {
    name: "normal_state",
    input: {
      llmBlockedCount: 0,
      reviewRequiredCount: 0,
      cautionFlagCount: 0,
      topLearningSupport: 0,
      currentPolicyMode: "balanced"
    },
    expected: {
      state: "normal",
      effectiveSafeToAct: true,
      recommendedPolicyMode: "balanced"
    }
  },
  {
    name: "cautious_from_flags",
    input: {
      llmBlockedCount: 0,
      reviewRequiredCount: 0,
      cautionFlagCount: 1,
      topLearningSupport: 0,
      currentPolicyMode: "balanced"
    },
    expected: {
      state: "cautious",
      effectiveSafeToAct: true,
      recommendedPolicyMode: "balanced"
    }
  },
  {
    name: "guarded_from_review",
    input: {
      llmBlockedCount: 0,
      reviewRequiredCount: 1,
      cautionFlagCount: 0,
      topLearningSupport: 0,
      currentPolicyMode: "balanced"
    },
    expected: {
      state: "guarded",
      effectiveSafeToAct: false,
      recommendedPolicyMode: "defensive"
    }
  },
  {
    name: "blocked_from_llm_block",
    input: {
      llmBlockedCount: 1,
      reviewRequiredCount: 0,
      cautionFlagCount: 0,
      topLearningSupport: 0,
      currentPolicyMode: "balanced"
    },
    expected: {
      state: "blocked",
      effectiveSafeToAct: false,
      recommendedPolicyMode: "defensive"
    }
  },
  {
    name: "learning_negative_soft",
    input: {
      llmBlockedCount: 0,
      reviewRequiredCount: 0,
      cautionFlagCount: 0,
      topLearningSupport: -1,
      currentPolicyMode: "balanced"
    },
    expected: {
      state: "cautious",
      effectiveSafeToAct: true,
      recommendedPolicyMode: "balanced"
    }
  }
];

export const portfolioPressureScenarios = [
  {
    name: "portfolio_normal",
    fights: [
      {
        adjustedUnitSize: 0.25,
        reviewRequired: false,
        cautionFlag: false,
        disagreementLearningSupport: 0
      },
      {
        adjustedUnitSize: 0.2,
        reviewRequired: false,
        cautionFlag: false,
        disagreementLearningSupport: 0
      }
    ],
    expected: {
      escalationState: "normal",
      reviewRequiredExposure: 0,
      cautionExposure: 0,
      negativeLearningPressure: 0
    }
  },
  {
    name: "portfolio_cautious_from_caution_exposure",
    fights: [
      {
        adjustedUnitSize: 0.5,
        reviewRequired: false,
        cautionFlag: true,
        disagreementLearningSupport: 0
      },
      {
        adjustedUnitSize: 0.45,
        reviewRequired: false,
        cautionFlag: true,
        disagreementLearningSupport: 0
      }
    ],
    expected: {
      escalationState: "cautious",
      reviewRequiredExposure: 0,
      cautionExposure: 0.95,
      negativeLearningPressure: 0
    }
  },
  {
    name: "portfolio_guarded_from_review_exposure",
    fights: [
      {
        adjustedUnitSize: 0.52,
        reviewRequired: true,
        cautionFlag: true,
        disagreementLearningSupport: -1
      },
      {
        adjustedUnitSize: 0.2,
        reviewRequired: false,
        cautionFlag: false,
        disagreementLearningSupport: 0
      }
    ],
    expected: {
      escalationState: "guarded",
      reviewRequiredExposure: 0.52,
      cautionExposure: 0.52,
      negativeLearningPressure: 1
    }
  },
  {
    name: "portfolio_blocked_from_review_exposure_critical",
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
        disagreementLearningSupport: -0.5
      }
    ],
    expected: {
      escalationState: "blocked",
      reviewRequiredExposure: 0.95,
      cautionExposure: 0.95,
      negativeLearningPressure: 1.5
    }
  },
  {
    name: "portfolio_blocked_from_negative_learning_pressure",
    fights: [
      {
        adjustedUnitSize: 0.2,
        reviewRequired: false,
        cautionFlag: true,
        disagreementLearningSupport: -1
      },
      {
        adjustedUnitSize: 0.2,
        reviewRequired: false,
        cautionFlag: true,
        disagreementLearningSupport: -0.6
      }
    ],
    expected: {
      escalationState: "blocked",
      reviewRequiredExposure: 0,
      cautionExposure: 0.4,
      negativeLearningPressure: 1.6
    }
  }
];

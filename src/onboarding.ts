import type { OnboardingAdapter } from "./temp-types/moltbot.js";

// Onboarding adapter for DingTalk
export const dingtalkOnboardingAdapter: OnboardingAdapter = {
  // Define onboarding flow for new users
  initialMessage: "Welcome to the DingTalk bot! I'm here to help you with your queries.",
  steps: [
    // Define onboarding steps
    {
      id: "welcome",
      message: "Hi there! I'm your new DingTalk assistant.",
      nextStep: null, // End of flow
    }
  ]
};
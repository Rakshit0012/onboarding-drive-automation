import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import OnboardingFlow from "@/components/OnboardingFlow";
import SuccessPage from "@/components/SuccessPage";

type AppState = "hero" | "onboarding" | "success";
type UserType = "employee" | "freelancer";

const Index = () => {
  const [state, setState] = useState<AppState>("hero");
  const [userType, setUserType] = useState<UserType>("employee");

  const handleStart = (type: UserType) => {
    setUserType(type);
    setState("onboarding");
  };

  return (
    <AnimatePresence mode="wait">
      {state === "hero" && (
        <HeroSection key="hero" onStart={handleStart} />
      )}
      {state === "onboarding" && (
        <OnboardingFlow
          key="onboarding"
          userType={userType}
          onSubmit={() => setState("success")}
          onBack={() => setState("hero")}
        />
      )}
      {state === "success" && (
        <SuccessPage key="success" onGoHome={() => setState("hero")} />
      )}
    </AnimatePresence>
  );
};

export default Index;

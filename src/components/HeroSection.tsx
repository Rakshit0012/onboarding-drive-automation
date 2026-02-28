import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import credflowLogo from "@/assets/credflow-logo.png";

type UserType = "employee" | "freelancer";

interface HeroSectionProps {
  onStart: (type: UserType) => void;
}

const HeroSection = ({ onStart }: HeroSectionProps) => {
  const [selected, setSelected] = useState<UserType>("employee");

  return (
    <div className="relative min-h-screen gradient-bg stars-bg flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <img src={credflowLogo} alt="Credflow AI" className="h-14 md:h-16" />
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-4 tracking-tight"
      >
        Welcome to{" "}
        <span className="gradient-text">Credflow AI</span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-lg md:text-xl text-muted-foreground text-center max-w-2xl mb-2"
      >
        Building the Best, With the Best.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-sm md:text-base text-muted-foreground/70 text-center mb-12"
      >
        Team HR | Empowering Talent, Accelerating Growth
      </motion.p>

      {/* Glass Toggle Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="glass glow-sm p-1.5 flex gap-1 mb-10"
      >
        {(["employee", "freelancer"] as UserType[]).map((type) => (
          <button
            key={type}
            onClick={() => setSelected(type)}
            className={`relative px-8 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
              selected === type
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {selected === type && (
              <motion.div
                layoutId="activeTab"
                className={`absolute inset-0 rounded-xl ${
                  type === "employee"
                    ? "bg-primary glow-primary"
                    : "bg-secondary glow-sm"
                }`}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {type === "employee" ? "🟣" : "🔵"}{" "}
              {type === "employee" ? "Employee" : "Freelancer"}
            </span>
          </button>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        onClick={() => onStart(selected)}
        className="group relative px-10 py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-lg glow-primary hover:scale-105 transition-transform duration-300"
      >
        Start Onboarding →
        <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all duration-300 -z-10" />
      </motion.button>
    </div>
  );
};

export default HeroSection;

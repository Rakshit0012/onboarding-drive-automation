import { useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Home } from "lucide-react";
import credflowLogo from "@/assets/credflow-logo.png";

interface SuccessPageProps {
  onGoHome: () => void;
}

const SuccessPage = ({ onGoHome }: SuccessPageProps) => {
  const submissionId = useMemo(() => crypto.randomUUID(), []);

  const confettiColors = [
    "bg-primary", "bg-secondary", "bg-accent",
    "bg-destructive", "bg-primary/70", "bg-secondary/70",
  ];

  return (
    <div className="relative min-h-screen gradient-bg stars-bg flex items-center justify-center px-4 overflow-hidden">
      {/* Confetti */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 rounded-sm ${confettiColors[i % confettiColors.length]} animate-confetti`}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="glass-strong glow-primary p-8 md:p-12 max-w-lg w-full text-center space-y-6"
      >
        <img src={credflowLogo} alt="Credflow AI" className="h-10 mx-auto" />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
        >
          <CheckCircle className="w-20 h-20 text-primary mx-auto" />
        </motion.div>

        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          ✅ Thank You!
        </h2>
        <p className="text-muted-foreground">
          Your onboarding form has been submitted successfully.
        </p>

        <div className="glass p-4 space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Submission ID</p>
          <p className="text-sm font-mono text-primary break-all">{submissionId}</p>
        </div>

        <div className="text-sm text-muted-foreground space-y-2">
          <p>Our HR team will review your submission and get back to you soon.</p>
          <p>You will receive an email confirmation shortly.</p>
          <p className="text-muted-foreground/60">
            If you have any questions, feel free to reach out to Team HR.
          </p>
        </div>

        <button
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-muted text-foreground font-medium hover:bg-muted/80 transition-all duration-300"
        >
          <Home className="w-4 h-4" /> Back to Home
        </button>
      </motion.div>
    </div>
  );
};

export default SuccessPage;

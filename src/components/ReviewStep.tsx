import { motion } from "framer-motion";
import { CheckCircle2, FileText, ArrowLeft } from "lucide-react";

interface ReviewStepProps {
  personalDetails: Record<string, string>;
  documents: Record<string, File[]>;
  documentLabels: Record<string, string>;
  onBack: () => void;
  onSubmit: () => void;
}

const ReviewStep = ({ personalDetails, documents, documentLabels, onBack, onSubmit }: ReviewStepProps) => {
  const totalFiles = Object.values(documents).reduce((sum, files) => sum + files.length, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="space-y-6"
    >
      {/* Personal Details */}
      <div className="glass-strong p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          Personal Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(personalDetails).map(([key, val]) => (
            <div key={key} className="space-y-0.5">
              <p className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</p>
              <p className="text-sm text-foreground">{val || "—"}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="glass-strong p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Documents ({totalFiles} file{totalFiles !== 1 ? "s" : ""} uploaded)
        </h3>
        <div className="space-y-2">
          {Object.entries(documents).map(([key, files]) => (
            <div key={key} className="flex items-start justify-between py-2 border-b border-border/50 last:border-0">
              <span className="text-sm text-muted-foreground">{documentLabels[key] || key}</span>
              <div className="text-right">
                {files.length > 0 ? (
                  files.map((f, i) => (
                    <p key={i} className="text-sm text-foreground">{f.name}</p>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground/50">Not uploaded</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted/30 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onSubmit}
          className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:scale-[1.02] transition-all duration-300 glow-primary"
        >
          🟢 Submit Application
        </button>
      </div>
    </motion.div>
  );
};

export default ReviewStep;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import credflowLogo from "@/assets/credflow-logo.png";
import StepIndicator from "./StepIndicator";
import FormInput from "./FormInput";
import FileUploadField from "./FileUploadField";
import ReviewStep from "./ReviewStep";

type UserType = "employee" | "freelancer";

interface OnboardingFlowProps {
  userType: UserType;
  onSubmit: () => void;
  onBack: () => void;
}

const EMPLOYEE_DOC_FIELDS = [
  { key: "tenthTwelfth", label: "10th / 12th Certificate", multiple: false },
  { key: "collegeDegree", label: "College Degree / Provisional / Marksheet", multiple: true },
  { key: "experienceCerts", label: "Previous Experience Certificates", multiple: true },
  { key: "internshipCerts", label: "Internship Certificates", multiple: true },
  { key: "offerLetter", label: "Previous Company Offer Letter", multiple: false },
  { key: "relievingLetter", label: "Previous Company Relieving Letter", multiple: false },
  { key: "salarySlips", label: "Last 3 Months Salary Slips", multiple: true },
  { key: "aadhaar", label: "Aadhaar Card", multiple: false },
  { key: "pan", label: "PAN Card", multiple: false },
];

const FREELANCER_DOC_FIELDS = [
  { key: "aadhaar", label: "Aadhaar Card", multiple: false },
  { key: "pan", label: "PAN Card", multiple: false },
];

const STEPS = ["Personal Details", "Documents", "Review & Submit"];

const OnboardingFlow = ({ userType, onSubmit, onBack }: OnboardingFlowProps) => {
  const [step, setStep] = useState(0);
  const [personalDetails, setPersonalDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [documents, setDocuments] = useState<Record<string, File[]>>({});

  const docFields = userType === "employee" ? EMPLOYEE_DOC_FIELDS : FREELANCER_DOC_FIELDS;

  const docLabels = Object.fromEntries(docFields.map((d) => [d.key, d.label]));

  const updateField = (field: string, value: string) => {
    setPersonalDetails((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!personalDetails.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!personalDetails.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalDetails.email))
      newErrors.email = "Invalid email format";
    if (!personalDetails.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{7,15}$/.test(personalDetails.phone.replace(/[\s\-+()]/g, "")))
      newErrors.phone = "Invalid phone number";
    if (!personalDetails.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateStep1()) return;
    setStep((s) => Math.min(s + 1, 2));
  };

  const handleBack = () => {
    if (step === 0) {
      onBack();
    } else {
      setStep((s) => s - 1);
    }
  };

  return (
    <div className="min-h-screen gradient-bg stars-bg flex flex-col items-center px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <img src={credflowLogo} alt="Credflow AI" className="h-8" />
        <span className="text-sm text-muted-foreground px-3 py-1 rounded-full bg-muted/50 capitalize">
          {userType} Onboarding
        </span>
      </div>

      <div className="w-full max-w-2xl">
        <StepIndicator steps={STEPS} currentStep={step} />

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass-strong p-6 md:p-8 space-y-5"
            >
              <h2 className="text-xl font-semibold text-foreground">Personal Details</h2>
              <FormInput
                label="Full Name"
                name="fullName"
                required
                value={personalDetails.fullName}
                onChange={(v) => updateField("fullName", v)}
                error={errors.fullName}
              />
              <FormInput
                label="Email Address"
                name="email"
                type="email"
                required
                value={personalDetails.email}
                onChange={(v) => updateField("email", v)}
                error={errors.email}
              />
              <FormInput
                label="Phone Number"
                name="phone"
                type="tel"
                required
                value={personalDetails.phone}
                onChange={(v) => updateField("phone", v)}
                error={errors.phone}
              />
              <FormInput
                label="Residential Address"
                name="address"
                required
                multiline
                value={personalDetails.address}
                onChange={(v) => updateField("address", v)}
                error={errors.address}
              />
              <div className="flex gap-4 pt-2">
                <button
                  onClick={handleBack}
                  className="flex-1 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted/30 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:scale-[1.02] transition-all glow-sm flex items-center justify-center gap-2"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass-strong p-6 md:p-8 space-y-5"
            >
              <h2 className="text-xl font-semibold text-foreground">Document Upload</h2>
              {docFields.map((field) => (
                <FileUploadField
                  key={field.key}
                  label={field.label}
                  multiple={field.multiple}
                  files={documents[field.key] || []}
                  onFilesChange={(files) =>
                    setDocuments((prev) => ({ ...prev, [field.key]: files }))
                  }
                />
              ))}
              <div className="flex gap-4 pt-2">
                <button
                  onClick={handleBack}
                  className="flex-1 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted/30 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:scale-[1.02] transition-all glow-sm flex items-center justify-center gap-2"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <ReviewStep
              key="step3"
              personalDetails={personalDetails}
              documents={documents}
              documentLabels={docLabels}
              onBack={handleBack}
              onSubmit={onSubmit}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingFlow;

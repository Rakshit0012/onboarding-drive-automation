import { useState } from "react";
import { motion } from "framer-motion";

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  multiline?: boolean;
}

const FormInput = ({ label, name, type = "text", required, value, onChange, error, multiline }: FormInputProps) => {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="relative">
        {multiline ? (
          <textarea
            name={name}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder=" "
            rows={3}
            className={`w-full px-4 pt-6 pb-2 rounded-xl bg-input border transition-all duration-300 resize-none text-foreground ${
              error
                ? "border-destructive"
                : focused
                ? "border-primary glow-sm"
                : "border-border hover:border-muted-foreground/30"
            }`}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder=" "
            className={`w-full px-4 pt-6 pb-2 rounded-xl bg-input border transition-all duration-300 text-foreground ${
              error
                ? "border-destructive"
                : focused
                ? "border-primary glow-sm"
                : "border-border hover:border-muted-foreground/30"
            }`}
          />
        )}
        <label
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            isActive
              ? "top-2 text-xs text-primary font-medium"
              : "top-4 text-sm text-muted-foreground"
          }`}
        >
          {label}
          {required && <span className="text-destructive ml-0.5">*</span>}
        </label>
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-destructive text-xs mt-1 ml-1"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
};

export default FormInput;

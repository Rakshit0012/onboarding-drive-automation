import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, X, FileText } from "lucide-react";

interface FileUploadFieldProps {
  label: string;
  required?: boolean;
  multiple?: boolean;
  files: File[];
  onFilesChange: (files: File[]) => void;
}

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const FileUploadField = ({ label, required, multiple, files, onFilesChange }: FileUploadFieldProps) => {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter(
      (f) => ALLOWED_TYPES.includes(f.type) && f.size <= MAX_SIZE
    );
    if (multiple) {
      onFilesChange([...files, ...valid]);
    } else {
      onFilesChange(valid.slice(0, 1));
    }
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-2"
    >
      <label className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
        {multiple && (
          <span className="text-muted-foreground text-xs ml-2">(Multiple allowed)</span>
        )}
      </label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
          dragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-muted-foreground/40 hover:bg-muted/20"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">
          Drag & drop or <span className="text-primary font-medium">browse</span>
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          PDF, JPG, PNG, DOC, DOCX · Max 10MB
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-1.5">
          {files.map((file, i) => (
            <div
              key={`${file.name}-${i}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 text-sm"
            >
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <span className="truncate flex-1 text-foreground">{file.name}</span>
              <span className="text-xs text-muted-foreground shrink-0">
                {(file.size / 1024).toFixed(0)} KB
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(i);
                }}
                className="text-muted-foreground hover:text-destructive transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default FileUploadField;

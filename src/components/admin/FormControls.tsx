"use client";

import React, { useState } from "react";
import { Plus, X, Check, Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-mono font-bold tracking-[0.14em] uppercase transition-all duration-150 cursor-pointer select-none rounded-xs disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeStyles = {
    sm: "px-2.5 py-1 text-[10px] gap-1.5",
    md: "px-4 py-2 text-[11px] gap-2",
    lg: "px-6 py-3 text-[12px] gap-2.5 shadow-sm",
  };

  const variantStyles = {
    primary:
      "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] hover:bg-[#2D2A26] dark:hover:bg-[#EAE4DC] border border-[#121212] dark:border-[#FAF8F5] shadow-[2px_2px_0px_#12121225] dark:shadow-[2px_2px_0px_#00000050] hover:shadow-none",
    secondary:
      "bg-[#FAF8F5] dark:bg-[#18181A] text-[#121212] dark:text-[#FAF8F5] hover:bg-[#EAE4D9] dark:hover:bg-[#252528] border border-[#121212]/30 dark:border-[#383530] hover:border-[#121212] dark:hover:border-[#FAF8F5]",
    danger:
      "bg-[#DC2626] text-white hover:bg-[#B91C1C] border border-[#DC2626] shadow-[2px_2px_0px_#991B1B40]",
    gold: "bg-[#B8860B] dark:bg-[#D4AF37] text-white dark:text-[#121212] hover:bg-[#996F09] dark:hover:bg-[#C5A030] border border-[#B8860B] dark:border-[#D4AF37]",
    ghost: "bg-transparent text-[#6B655D] dark:text-[#C5BEB4] hover:text-[#121212] dark:hover:text-[#FAF8F5] hover:bg-[#121212]/5 dark:hover:bg-[#FAF8F5]/10",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 size={13} className="animate-spin" /> : icon}
      <span>{children}</span>
    </button>
  );
};

export const FormField: React.FC<{
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ label, helperText, error, required, children, className = "" }) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block font-mono text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] text-[#121212] dark:text-[#FAF8F5] uppercase">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {children}
      {helperText && !error && (
        <p className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188] leading-tight">{helperText}</p>
      )}
      {error && <p className="font-sans text-[11px] text-[#DC2626] leading-tight">{error}</p>}
    </div>
  );
};

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({ error, className = "", ...props }) => {
  return (
    <input
      className={`w-full px-3 py-2 bg-[#FAF8F5] dark:bg-[#141416] border text-[12.5px] sm:text-[13px] font-sans text-[#121212] dark:text-[#FAF8F5] placeholder-[#8A8178] dark:placeholder-[#6B655D] focus:outline-none transition-colors rounded-xs ${
        error
          ? "border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]"
          : "border-[#121212]/30 dark:border-[#383530] focus:border-[#121212] dark:focus:border-[#D4AF37] focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
      } ${className}`}
      {...props}
    />
  );
};

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const TextArea: React.FC<TextAreaProps> = ({ error, rows = 3, className = "", ...props }) => {
  return (
    <textarea
      rows={rows}
      className={`w-full px-3 py-2 bg-[#FAF8F5] dark:bg-[#141416] border text-[12.5px] sm:text-[13px] font-sans text-[#121212] dark:text-[#FAF8F5] placeholder-[#8A8178] dark:placeholder-[#6B655D] focus:outline-none transition-colors rounded-xs resize-y ${
        error
          ? "border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]"
          : "border-[#121212]/30 dark:border-[#383530] focus:border-[#121212] dark:focus:border-[#D4AF37] focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
      } ${className}`}
      {...props}
    />
  );
};

export interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { label: string; value: string | number }[];
  error?: boolean;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  options,
  error,
  className = "",
  ...props
}) => {
  return (
    <select
      className={`w-full px-3 py-2 bg-[#FAF8F5] dark:bg-[#141416] border text-[12.5px] sm:text-[13px] font-sans text-[#121212] dark:text-[#FAF8F5] focus:outline-none transition-colors rounded-xs cursor-pointer ${
        error
          ? "border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]"
          : "border-[#121212]/30 dark:border-[#383530] focus:border-[#121212] dark:focus:border-[#D4AF37] focus:ring-1 focus:ring-[#121212] dark:focus:ring-[#D4AF37]"
      } ${className}`}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5]">
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export interface SwitchToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

export const SwitchToggle: React.FC<SwitchToggleProps> = ({
  label,
  checked,
  onChange,
  description,
}) => {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none py-1">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border border-[#121212] dark:border-[#383530] transition-colors duration-200 ease-in-out focus:outline-none mt-0.5 ${
          checked ? "bg-[#121212] dark:bg-[#D4AF37]" : "bg-[#EAE4D9] dark:bg-[#252528]"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-[#FAF8F5] dark:bg-[#121212] shadow-xs ring-0 transition duration-200 ease-in-out mt-[2px] ml-[2px] ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>

      <div className="flex flex-col">
        <span className="font-mono text-[11px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase">
          {label}
        </span>
        {description && (
          <span className="font-sans text-[11px] text-[#6B655D] dark:text-[#9A9188] leading-tight">
            {description}
          </span>
        )}
      </div>
    </label>
  );
};

export interface TagsInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

export const TagsInput: React.FC<TagsInputProps> = ({
  tags,
  onChange,
  placeholder = "Type tag and press Enter...",
}) => {
  const [inputVal, setInputVal] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = inputVal.trim();
      if (val && !tags.includes(val)) {
        onChange([...tags, val]);
        setInputVal("");
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  return (
    <div className="w-full min-h-[38px] p-1.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] rounded-xs flex flex-wrap items-center gap-1.5 transition-colors">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F5F0EE] dark:bg-[#1C1C1F] border border-[#121212]/20 dark:border-[#383530] text-[10px] font-mono font-medium text-[#121212] dark:text-[#FAF8F5] rounded-xs"
        >
          <span>#{tag}</span>
          <button
            type="button"
            onClick={() => removeTag(tag)}
            className="hover:text-red-500 transition-colors cursor-pointer"
          >
            <X size={11} />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? placeholder : "Add more..."}
        className="flex-1 min-w-[120px] px-1.5 py-0.5 bg-transparent text-[12px] font-sans focus:outline-none text-[#121212] dark:text-[#FAF8F5] placeholder-[#8A8178] dark:placeholder-[#6B655D]"
      />
    </div>
  );
};


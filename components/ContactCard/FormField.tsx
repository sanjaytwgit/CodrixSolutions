import React from "react";
import { ContactFormFieldProps } from "@/types";

export default function FormField({
  label,
  placeholder,
  type = "text",
  textarea = false,
  rows = 4,
  className = "",
}: ContactFormFieldProps) {
  return (
    <div className={`grid gap-2 ${className}`}>
      <label className="text-sm text-codrix-muted">{label}</label>
      {textarea ? (
        <textarea
          required
          rows={rows}
          placeholder={placeholder}
          className="input"
        />
      ) : (
        <input
          required
          type={type}
          placeholder={placeholder}
          className="input"
        />
      )}
    </div>
  );
}

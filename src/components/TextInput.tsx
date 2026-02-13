import React from "react";

/**
 * TextInput - A fully controlled, reusable input component
 *
 * This component:
 * - Does NOT use useState (fully controlled by parent)
 * - Accepts all state and handlers via props
 * - Is reusable across different forms
 */

interface TextInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  value,
  onChange,
  onBlur,
  error,
}) => {
  // TODO: Consider alternative patterns:
  // - Could onChange accept (value: string) instead of the event?
  // - What are the tradeoffs of forwarding the raw event vs extracting the value?
  // - How does this affect reusability and parent component design?

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", marginBottom: "0.25rem" }}>
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        style={{
          padding: "0.5rem",
          fontSize: "1rem",
          border: error ? "2px solid red" : "1px solid #ccc",
          borderRadius: "4px",
          width: "100%",
          maxWidth: "300px",
        }}
      />
      {error && (
        <div
          style={{ color: "red", fontSize: "0.875rem", marginTop: "0.25rem" }}
        >
          {error}
        </div>
      )}
    </div>
  );
};

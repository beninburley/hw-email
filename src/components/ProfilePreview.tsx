import React from "react";

/**
 * ProfilePreview - A pure presentational component
 *
 * This component is "pure" because:
 * - It has no internal state
 * - It has no event handlers or side effects
 * - It only receives data via props and renders it
 * - Same props always produce same output
 */

interface ProfilePreviewProps {
  name: string;
  email: string;
  isValid: boolean;
}

export const ProfilePreview: React.FC<ProfilePreviewProps> = ({
  name,
  email,
  isValid,
}) => {
  return (
    <div
      style={{
        marginTop: "2rem",
        padding: "1rem",
        border: "1px solid #ccc",
        borderRadius: "4px",
        backgroundColor: "#f9f9f900",
      }}
    >
      <h3>Profile Preview</h3>
      <div style={{ marginTop: "0.5rem" }}>
        <strong>Name:</strong> {name || "(not provided)"}
      </div>
      <div style={{ marginTop: "0.5rem" }}>
        <strong>Email:</strong> {email || "(not provided)"}
      </div>
      <div style={{ marginTop: "0.5rem" }}>
        <strong>Status:</strong>{" "}
        <span style={{ color: isValid ? "green" : "red" }}>
          {isValid ? "✓ Valid" : "✗ Invalid"}
        </span>
      </div>
    </div>
  );
};

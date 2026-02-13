import React, { useState } from "react";
import { TextInput } from "./TextInput";
import { ProfilePreview } from "./ProfilePreview";

/**
 * ProfileEditor - The parent component that owns all form state
 *
 * Responsibilities:
 * - Manages form values (name, email)
 * - Tracks which fields have been "touched"
 * - Validates input (after fields are touched)
 * - Passes controlled props down to TextInput
 * - Computes whether overall profile is valid
 */

interface FormState {
  name: string;
  email: string;
}

interface TouchedState {
  name: boolean;
  email: boolean;
}

export const ProfileEditor: React.FC = () => {
  const [formValues, setFormValues] = useState<FormState>({
    name: "",
    email: "",
  });

  const [touched, setTouched] = useState<TouchedState>({
    name: false,
    email: false,
  });

  const validateField = (field: keyof FormState, value: string): string => {
    if (field === "email" && !value.includes("@")) {
      return "Email must contain '@'";
    } else if (field === "name" && value.trim() === "") {
      return "Name is required";
    }

    return "";
  };

  const handleChange =
    (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleBlur =
    (field: keyof FormState) => (_e: React.FocusEvent<HTMLInputElement>) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
    };

  const isProfileValid = (): boolean => {
    const nameError = validateField("name", formValues.name);
    const emailError = validateField("email", formValues.email);

    return nameError === "" && emailError === ""; // Placeholder - replace with actual logic
  };

  const getError = (field: keyof FormState): string | undefined => {
    if (!touched[field]) {
      return undefined;
    }

    const errorMessage = validateField(field, formValues[field]);

    return errorMessage || undefined;
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Profile Editor</h2>

      <TextInput
        label="Name"
        value={formValues.name}
        onChange={handleChange("name")}
        onBlur={handleBlur("name")}
        error={getError("name")}
      />

      <TextInput
        label="Email"
        value={formValues.email}
        onChange={handleChange("email")}
        onBlur={handleBlur("email")}
        error={getError("email")}
      />

      <ProfilePreview
        name={formValues.name}
        email={formValues.email}
        isValid={isProfileValid()}
      />
    </div>
  );
};

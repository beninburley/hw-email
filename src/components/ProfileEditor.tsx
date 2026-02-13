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

// TODO: Define a type for your form state structure
// Consider: Should these be in one object or separate state variables?
// What are the tradeoffs of each approach?
interface FormState {
  name: string;
  email: string;
}

interface TouchedState {
  name: boolean;
  email: boolean;
}

export const ProfileEditor: React.FC = () => {
  // TODO: Initialize your state
  // Think about: What initial values make sense?
  const [formValues, setFormValues] = useState<FormState>({
    name: "",
    email: "",
  });

  const [touched, setTouched] = useState<TouchedState>({
    name: false,
    email: false,
  });

  // Suppress unused variable warnings for scaffolding
  // Remove this line when you implement the handlers below
  void setFormValues;
  void touched;
  void setTouched;

  // TODO: Implement validation logic
  // Questions to consider:
  // - Should validation run on every render?
  // - Should it run only when a field is touched?
  // - What data structure should validation errors use?
  const validateField = (_field: keyof FormState, _value: string): string => {
    // TODO: Implement validation rules
    // - Name must be non-empty
    // - Email must contain "@"
    // Return empty string if valid, error message if invalid

    return ""; // Placeholder - replace with validation logic
  };

  // TODO: Implement change handler
  // Suppress unused variable warnings for scaffolding functions
  // Remove this line when you use these functions in getError and the handlers
  void validateField;

  // This should update the form values state
  // Type signature is provided - implement the body
  const handleChange =
    (_field: keyof FormState) => (_e: React.ChangeEvent<HTMLInputElement>) => {
      // TODO: Update the appropriate field in formValues
      // Hint: You may want to use the functional setState pattern
      // Example: setFormValues(prev => ({ ...prev, [field]: e.target.value }))
    };

  // TODO: Implement blur handler
  // This should mark a field as "touched"
  // Consider: Why do we track touched state separately?
  const handleBlur =
    (_field: keyof FormState) => (_e: React.FocusEvent<HTMLInputElement>) => {
      // TODO: Mark this field as touched
      // Think about: What happens if you mark it touched on every change instead?
      // Example: setTouched(prev => ({ ...prev, [field]: true }))
    };

  // TODO: Compute whether the profile is valid
  // Consider: Should this be computed during render, or stored in state?
  // What are the tradeoffs?
  const isProfileValid = (): boolean => {
    // TODO: Implement logic to check if all fields are valid
    // Hint: A profile is valid if both name is non-empty AND email contains "@"

    return false; // Placeholder - replace with actual logic
  };

  // TODO: Compute error messages for each field
  // Should errors be shown before a field is touched?
  const getError = (_field: keyof FormState): string | undefined => {
    // TODO: Implement logic to return error message if:
    // 1. The field has been touched, AND
    // 2. The field is invalid
    // Otherwise return undefined
    // You may need to use: touched[field], validateField(field, formValues[field])

    return undefined; // Placeholder
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Profile Editor</h2>

      {/* TODO: Wire up the TextInput components with proper props */}
      {/* Consider: How should you pass the change and blur handlers? */}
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

      {/* TODO: Verify ProfilePreview receives correct props */}
      <ProfilePreview
        name={formValues.name}
        email={formValues.email}
        isValid={isProfileValid()}
      />
    </div>
  );
};

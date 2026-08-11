// src/components/Input.jsx
// Reusable form field — label, input/textarea/select aur error message ek saath handle karta hai.
// as="textarea" ya as="select" pass karke type badal sakte hain.

import "./Input.css";

export default function Input({
  label,
  name,
  as = "input", // "input" | "textarea" | "select"
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = false,
  options = [], // as="select" hone par [{ value, label }]
  rows = 3,
  ...rest
}) {
  const fieldId = `field-${name}`;
  const hasError = Boolean(error);

  const sharedProps = {
    id: fieldId,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    className: `input-field${hasError ? " input-field--error" : ""}`,
    "aria-invalid": hasError,
    "aria-describedby": hasError ? `${fieldId}-error` : undefined,
    ...rest,
  };

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={fieldId} className="input-label">
          {label}
          {required && <span className="input-required"> *</span>}
        </label>
      )}

      {as === "textarea" && <textarea rows={rows} {...sharedProps} />}

      {as === "select" && (
        <select {...sharedProps}>
          <option value="" disabled>
            {placeholder || "Select..."}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      {as === "input" && <input type={type} {...sharedProps} />}

      {hasError && (
        <span id={`${fieldId}-error`} className="input-error">
          {error}
        </span>
      )}
    </div>
  );
}

// src/components/Button.jsx
// Reusable Button — variant prop se primary / secondary / danger style milti hai.

import "./Button.css";

export default function Button({
  children,
  variant = "primary", // "primary" | "secondary" | "danger"
  type = "button",
  onClick,
  disabled = false,
  fullWidth = false,
  ...rest
}) {
  const classNames = [
    "btn",
    `btn--${variant}`,
    fullWidth ? "btn--full" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}

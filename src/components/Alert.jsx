// src/components/Alert.jsx
// Inline alert box — error/success/warning messages dikhane ke liye.
// Usage: <Alert type="error">Something went wrong</Alert>

import "./Alert.css";

export default function Alert({ type = "error", children, onClose }) {
  return (
    <div className={`alert alert--${type}`} role="alert">
      <span className="alert__message">{children}</span>
      {onClose && (
        <button
          type="button"
          className="alert__close"
          onClick={onClose}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  );
}

import "./Button.css";

/**
 * Shared Button.
 * variant: "primary" | "secondary" | "danger"
 */
function Button({ children, variant = "primary", type = "button", onClick, disabled, ...rest }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;

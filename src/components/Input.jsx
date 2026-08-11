import "./Input.css";

/**
 * Shared text/select input with an optional label and error message.
 * Pass `as="select"` + `children` to render a <select> instead of <input>.
 */
function Input({ label, id, error, as = "input", children, ...rest }) {
  const Tag = as;
  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <Tag id={id} className={`input-field ${error ? "input-field-error" : ""}`} {...rest}>
        {children}
      </Tag>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
}

export default Input;

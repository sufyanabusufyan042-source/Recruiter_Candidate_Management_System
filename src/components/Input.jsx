import "./Input.css";

/**
 * Shared text/select input with an optional label and error message.
 * Pass `as="select"` + `options={[{value, label}]}` to render a <select>,
 * or `as="select"` + `children` if you want to write <option> tags manually.
 */
function Input({ label, id, error, as = "input", children, options, ...rest }) {
  const Tag = as;

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <Tag id={id} className={`input-field ${error ? "input-field-error" : ""}`} {...rest}>
        {options
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))
          : children}
      </Tag>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
}

export default Input;
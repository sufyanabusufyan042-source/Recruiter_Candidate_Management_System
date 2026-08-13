import "./Alert.css";

/**
 * type: "error" | "success" | "info" | "warning"
 */
export default function Alert({ type = "info", children, onRetry }) {
  return (
    <div className={`alert alert--${type}`} role="alert">
      <span className="alert__message">{children}</span>
      {onRetry && (
        <button type="button" className="alert__retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
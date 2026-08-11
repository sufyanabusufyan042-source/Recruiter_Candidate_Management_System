import "./Alert.css";

// type: "error" | "success" | "warning" | "info"
function Alert({ type = "info", children }) {
  return <div className={`alert alert-${type}`}>{children}</div>;
}

export default Alert;

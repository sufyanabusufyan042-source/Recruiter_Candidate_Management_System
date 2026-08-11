import "./StatusBadge.css";

// status must be one of: "New" | "Interview" | "Selected" | "Rejected"
const STATUS_CLASS_MAP = {
  New: "badge-neutral",
  Interview: "badge-warning",
  Selected: "badge-success",
  Rejected: "badge-danger",
};

function StatusBadge({ status }) {
  const className = STATUS_CLASS_MAP[status] || "badge-neutral";
  return <span className={`status-badge ${className}`}>{status}</span>;
}

export default StatusBadge;

// src/components/StatusBadge.jsx
// Pill-shaped status badge — status prop ke hisaab se color badal jata hai.
// Usage: <StatusBadge status="Interview" />

import "./StatusBadge.css";

const STATUS_CLASS_MAP = {
  New: "badge--neutral",
  Interview: "badge--warning",
  Selected: "badge--success",
  Rejected: "badge--danger",
};

export default function StatusBadge({ status }) {
  const className = STATUS_CLASS_MAP[status] || "badge--neutral";

  return <span className={`badge ${className}`}>{status}</span>;
}

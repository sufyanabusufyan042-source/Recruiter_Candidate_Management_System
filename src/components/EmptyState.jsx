// src/components/EmptyState.jsx
// Jab list empty ho ya kuch data na ho tab ye dikhta hai.
// Usage: <EmptyState message="No candidates found." actionLabel="Add Candidate" onAction={...} />

import Button from "./Button";
import "./EmptyState.css";

export default function EmptyState({ message = "No data found.", actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">📭</div>
      <p className="empty-state__message">{message}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

// src/components/ConfirmDialog.jsx
// Simple modal confirmation dialog — jab bhi user se "Yes / No" type confirmation chahiye ho.
// Usage: <ConfirmDialog
//          open={showConfirm}
//          title="Discard changes?"
//          message="Aap ke changes save nahi honge."
//          confirmLabel="Discard"
//          onConfirm={...}
//          onCancel={...}
//        />

import Button from "./Button";
import "./ConfirmDialog.css";

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "danger",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="confirm-dialog__overlay" onClick={onCancel}>
      <div
        className="confirm-dialog__box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="confirm-dialog-title" className="confirm-dialog__title">
          {title}
        </h3>
        {message && <p className="confirm-dialog__message">{message}</p>}

        <div className="confirm-dialog__actions">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

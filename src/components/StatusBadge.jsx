import './StatusBadge.css'

const STATUS_STYLES = {
  New: 'status-badge--neutral',
  Interview: 'status-badge--warning',
  Selected: 'status-badge--success',
  Rejected: 'status-badge--danger',
}

export default function StatusBadge({ status }) {
  const styleClass = STATUS_STYLES[status] || 'status-badge--neutral'
  return <span className={`status-badge ${styleClass}`}>{status}</span>
}

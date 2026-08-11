import './Header.css'

/**
 * NOTE: Minimal placeholder header (owned by Aoun in the final app).
 * Kept simple so it doesn't clash with his upcoming layout branch.
 */
export default function Header({ title }) {
  return (
    <header className="header">
      <h1 className="header__title">{title}</h1>
    </header>
  )
}

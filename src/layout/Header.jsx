import "./Header.css";

function Header({ onMenuClick }) {
  return (
    <header className="header">
      <button
        className="header-menu-btn"
        aria-label="Open navigation menu"
        onClick={onMenuClick}
      >
        ☰
      </button>
      <h1 className="header-title">Recruiter Portal</h1>
      <div className="header-user">
        <span className="header-user-avatar">RA</span>
      </div>
    </header>
  );
}

export default Header;

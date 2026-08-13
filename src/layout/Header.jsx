import { useState } from "react";
import "./Header.css";

function Header({ onMenuClick }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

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
        <button
          className="header-user-avatar"
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          aria-label="Open recruiter menu"
        >
          RA
        </button>

        {isProfileOpen && (
          <div className="profile-dropdown">
            <div className="profile-name">Recruiter</div>

            <button className="profile-dropdown-item">
              Profile
            </button>

            <button className="profile-dropdown-item">
              Settings
            </button>

            <button className="profile-dropdown-item">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
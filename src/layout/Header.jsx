import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import "./Header.css";

function getInitials(name) {
  if (!name) return "RA";
  const parts = name.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "");
  return initials.join("") || "RA";
}

function Header({ onMenuClick }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isProfileOpen) return;

    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isProfileOpen]);

  async function handleLogout() {
    setIsProfileOpen(false);
    await logout();
    navigate("/login", { replace: true });
  }

  function handleProfileClick() {
    setIsProfileOpen(false);
    navigate("/profile");
  }

  function handleSettingsClick() {
    setIsProfileOpen(false);
    navigate("/settings");
  }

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

      <div className="header-user" ref={menuRef}>
        <button
          className="header-user-avatar"
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          aria-label="Open recruiter menu"
        >
          {getInitials(user?.name)}
        </button>

        {isProfileOpen && (
          <div className="profile-dropdown">
            <div className="profile-name">{user?.name || "Recruiter"}</div>

            <button className="profile-dropdown-item" onClick={handleProfileClick}>
              Profile
            </button>

            <button className="profile-dropdown-item" onClick={handleSettingsClick}>
              Settings
            </button>

            <button className="profile-dropdown-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
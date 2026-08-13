import { useAuth } from "../context/useAuth.js";
import Card from "../components/Card.jsx";
import "./CandidatePageShared.css";

function getInitials(name) {
  if (!name) return "RA";
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "RA";
}

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1 className="page-title">Profile</h1>

      <Card className="profile-card">
        <div className="profile-avatar-lg">{getInitials(user?.name)}</div>
        <div className="profile-info">
          <div className="profile-row">
            <span className="profile-label">Name</span>
            <span className="profile-value">{user?.name || "—"}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Email</span>
            <span className="profile-value">{user?.email || "—"}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Role</span>
            <span className="profile-value">{user?.role || "Recruiter"}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
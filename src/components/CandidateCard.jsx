import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
import { formatExperience, formatSkills, getInitials } from "../utils/formatters.js";
import "./CandidateCard.css";

/**
 * Represents one candidate — rendered as a table row on desktop
 * and collapses into a stacked card on mobile (pure CSS, no JS branching).
 */
  function CandidateCard({ candidate }) {
  const {
  id,
  _id,
  fullName,
  email,
  location,
  experienceYears,
  skills,
  status,
  } = candidate;

const candidateId = id || _id;
  return (
    <Link to={`/candidates/${candidateId}`} className="candidate-row">
      <div className="candidate-row-cell candidate-row-name" data-label="Candidate">
        <span className="candidate-avatar">{getInitials(fullName)}</span>
        <div>
          <div className="candidate-name">{fullName}</div>
          <div className="candidate-email">{email}</div>
        </div>
      </div>

      <div className="candidate-row-cell" data-label="Location">
        {location || "-"}
      </div>

      <div className="candidate-row-cell" data-label="Experience">
        {formatExperience(experienceYears)}
      </div>

      <div className="candidate-row-cell candidate-row-skills" data-label="Skills">
        {formatSkills(skills) || "-"}
      </div>

      <div className="candidate-row-cell" data-label="Status">
        <StatusBadge status={status} />
      </div>
    </Link>
  );
}

export default CandidateCard;

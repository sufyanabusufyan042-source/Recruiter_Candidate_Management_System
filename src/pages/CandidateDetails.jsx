import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { candidateService } from "../api/candidateService.js";
import "./CandidateDetails.css";

const STATUS_OPTIONS = ["New", "Interview", "Selected", "Rejected"];

function CandidateDetails() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchCandidate() {
      setLoading(true);
      setError(null);
      try {
        const data = await candidateService.getById(id);
        if (isMounted) {
          setCandidate(data);
          setNotesDraft(data.notes || "");
        }
      } catch (err) {
        if (isMounted) setError(err.message || "Failed to load candidate.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchCandidate();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleStatusChange(newStatus) {
    if (!candidate || newStatus === candidate.status || savingStatus) return;

    const previous = candidate;
    setSavingStatus(true);
    setCandidate({ ...candidate, status: newStatus }); // optimistic update

    try {
      await candidateService.update(id, { ...candidate, status: newStatus });
    } catch (err) {
      setCandidate(previous); // roll back on failure
      setError(err.message || "Failed to update status.");
    } finally {
      setSavingStatus(false);
    }
  }

  async function handleSaveNotes() {
    if (!candidate || savingNotes) return;

    setSavingNotes(true);
    setNotesSaved(false);
    try {
      const updated = await candidateService.update(id, {
        ...candidate,
        notes: notesDraft,
      });
      setCandidate(updated);
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 2000);
    } catch (err) {
      setError(err.message || "Failed to save notes.");
    } finally {
      setSavingNotes(false);
    }
  }

  if (loading) {
    return <p>Loading candidate...</p>;
  }

  if (error) {
    return (
      <div className="candidate-details">
        <p>{error}</p>
        <Link to="/candidates" className="candidate-details__back">
          ← Back to list
        </Link>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="candidate-details">
        <p>No candidate found with ID: {id}</p>
        <Link to="/candidates" className="candidate-details__back">
          ← Back to list
        </Link>
      </div>
    );
  }

  const initials = candidate.fullName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="candidate-details">
      <div className="candidate-details__topbar">
        <Link to="/candidates" className="candidate-details__back">
          ← Back to list
        </Link>
      </div>

      <div className="candidate-details__grid">
        <div className="candidate-details__main">
          <div className="candidate-details__profile-header">
            <div className="candidate-details__avatar">{initials}</div>
            <div>
              <h2 className="candidate-details__name">{candidate.fullName}</h2>
              <span className={`status-option status-option--active`}>
                {candidate.status}
              </span>
            </div>
          </div>

          <dl className="candidate-details__info-list">
            <div className="candidate-details__info-row">
              <dt>Email</dt>
              <dd>{candidate.email}</dd>
            </div>
            <div className="candidate-details__info-row">
              <dt>Phone</dt>
              <dd>{candidate.phone}</dd>
            </div>
            <div className="candidate-details__info-row">
              <dt>Location</dt>
              <dd>{candidate.location}</dd>
            </div>
            <div className="candidate-details__info-row">
              <dt>Education</dt>
              <dd>{candidate.education}</dd>
            </div>
            <div className="candidate-details__info-row">
              <dt>Experience</dt>
              <dd>{candidate.experienceYears} years</dd>
            </div>
          </dl>

          {candidate.skills?.length > 0 && (
            <div>
              <h3 className="candidate-details__section-title">Skills</h3>
              <div className="candidate-details__skills">
                {candidate.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="candidate-details__side">
          <div>
            <h3 className="candidate-details__section-title">Status</h3>
            <div className="status-manager">
              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  disabled={savingStatus}
                  className={`status-option ${
                    candidate.status === option ? "status-option--active" : ""
                  }`}
                  onClick={() => handleStatusChange(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="candidate-details__hint">
              Click a status to update this candidate.
            </p>
          </div>

          <div>
            <h3 className="candidate-details__section-title">Notes</h3>
            <textarea
              className="notes-textarea"
              rows={5}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Add notes about this candidate..."
            />
            <div className="notes-actions">
              <button
                type="button"
                className="status-option"
                disabled={savingNotes}
                onClick={handleSaveNotes}
              >
                {savingNotes ? "Saving..." : "Save Notes"}
              </button>
              {notesSaved && <span className="notes-saved">Saved ✓</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateDetails;
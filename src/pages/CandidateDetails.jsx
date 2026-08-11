import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { candidateService } from '../api/candidateService'
import { ApiError } from '../api/api'
import Card from '../components/Card'
import Loader from '../components/Loader'
import Alert from '../components/Alert'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'
import { formatDate, formatExperience } from '../utils/formatters'
import './CandidateDetails.css'

const STATUS_OPTIONS = ['New', 'Interview', 'Selected', 'Rejected']

export default function CandidateDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [candidate, setCandidate] = useState(null)
  const [status, setStatus] = useState('loading') // loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  const [notesDraft, setNotesDraft] = useState('')
  const [savingNotes, setSavingNotes] = useState(false)
  const [notesSaved, setNotesSaved] = useState(false)

  const [statusUpdating, setStatusUpdating] = useState(false)
  const [actionError, setActionError] = useState('')

  const loadCandidate = async () => {
    setStatus('loading')
    setErrorMessage('')
    try {
      const data = await candidateService.getById(id)
      setCandidate(data)
      setNotesDraft(data.notes || '')
      setStatus('success')
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.status === 404
            ? 'This candidate could not be found. They may have been deleted.'
            : err.message
          : 'Something went wrong while loading this candidate.'
      setErrorMessage(message)
      setStatus('error')
    }
  }

  useEffect(() => {
    loadCandidate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleStatusChange = async (newStatus) => {
    if (!candidate || newStatus === candidate.status) return
    setActionError('')
    setStatusUpdating(true)
    const previous = candidate.status
    setCandidate({ ...candidate, status: newStatus }) // optimistic update
    try {
      await candidateService.update(candidate.id, { ...candidate, status: newStatus })
    } catch (err) {
      setCandidate({ ...candidate, status: previous }) // revert on failure
      setActionError(
        err instanceof ApiError ? err.message : 'Could not update the status. Please try again.'
      )
    } finally {
      setStatusUpdating(false)
    }
  }

  const handleSaveNotes = async () => {
    if (!candidate) return
    setActionError('')
    setSavingNotes(true)
    setNotesSaved(false)
    try {
      const updated = await candidateService.update(candidate.id, {
        ...candidate,
        notes: notesDraft,
      })
      setCandidate(updated)
      setNotesSaved(true)
      setTimeout(() => setNotesSaved(false), 2500)
    } catch (err) {
      setActionError(
        err instanceof ApiError ? err.message : 'Could not save notes. Please try again.'
      )
    } finally {
      setSavingNotes(false)
    }
  }

  if (status === 'loading') {
    return <Loader label="Loading candidate..." />
  }

  if (status === 'error') {
    return (
      <div className="candidate-details">
        <Alert type="error" onRetry={loadCandidate}>
          {errorMessage}
        </Alert>
        <Link to="/candidates" className="candidate-details__back">
          ← Back to candidates
        </Link>
      </div>
    )
  }

  return (
    <div className="candidate-details">
      <div className="candidate-details__topbar">
        <Link to="/candidates" className="candidate-details__back">
          ← Back to candidates
        </Link>
        <Button variant="primary" onClick={() => navigate(`/candidates/${candidate.id}/edit`)}>
          Edit Candidate
        </Button>
      </div>

      {actionError && <Alert type="error">{actionError}</Alert>}

      <div className="candidate-details__grid">
        <Card className="candidate-details__profile">
          <div className="candidate-details__profile-header">
            <div className="candidate-details__avatar">
              {candidate.fullName?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <div>
              <h2 className="candidate-details__name">{candidate.fullName}</h2>
              <StatusBadge status={candidate.status} />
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
              <dd>{formatExperience(candidate.experienceYears)}</dd>
            </div>
            <div className="candidate-details__info-row">
              <dt>Applied On</dt>
              <dd>{formatDate(candidate.createdAt)}</dd>
            </div>
          </dl>

          <div className="candidate-details__skills-block">
            <h3 className="candidate-details__section-title">Skills</h3>
            <div className="candidate-details__skills">
              {(candidate.skills || []).map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <div className="candidate-details__side">
          <Card>
            <h3 className="candidate-details__section-title">Application Status</h3>
            <div className="status-manager">
              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option}
                  className={`status-option ${
                    candidate.status === option ? 'status-option--active' : ''
                  }`}
                  disabled={statusUpdating}
                  onClick={() => handleStatusChange(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            {statusUpdating && <p className="candidate-details__hint">Updating status...</p>}
          </Card>

          <Card>
            <h3 className="candidate-details__section-title">Recruiter Notes</h3>
            <textarea
              className="notes-textarea"
              rows={6}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Add private notes about this candidate..."
            />
            <div className="notes-actions">
              <Button variant="primary" onClick={handleSaveNotes} disabled={savingNotes}>
                {savingNotes ? 'Saving...' : 'Save Notes'}
              </Button>
              {notesSaved && <span className="notes-saved">Notes saved ✓</span>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

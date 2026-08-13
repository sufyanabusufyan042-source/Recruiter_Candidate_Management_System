import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { candidateService } from '../api/candidateService'
import { ApiError } from '../api/api'
import Card from '../components/Card'
import Loader from '../components/Loader'
import Alert from '../components/Alert'
import EmptyState from '../components/EmptyState'
import StatusBadge from '../components/StatusBadge'
import { formatDate } from '../utils/formatters'
import './Dashboard.css'

const STAT_CARDS = [
  { key: 'total', label: 'Total Candidates', icon: '👥', accent: 'primary' },
  { key: 'New', label: 'New Candidates', icon: '🆕', accent: 'neutral' },
  { key: 'Interview', label: 'Under Interview', icon: '🗣️', accent: 'warning' },
  { key: 'Selected', label: 'Selected', icon: '✅', accent: 'success' },
  { key: 'Rejected', label: 'Rejected', icon: '❌', accent: 'danger' },
]

export default function Dashboard() {
  const [candidates, setCandidates] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  const loadCandidates = async () => {
    setStatus('loading')
    setErrorMessage('')

    try {
      const data = await candidateService.getAll()

      console.log('CANDIDATE DATA:', data)

      setCandidates(Array.isArray(data) ? data : data.candidates || [])
      setStatus('success')
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Something went wrong while loading the dashboard.'

      setErrorMessage(message)
      setStatus('error')
    }
  }

useEffect(() => {
  let cancelled = false

  const load = async () => {
    setStatus('loading')
    setErrorMessage('')

    try {
      const data = await candidateService.getAll()

      if (!cancelled) {
        setCandidates(Array.isArray(data) ? data : data.candidates || [])
        setStatus('success')
      }
    } catch (err) {
      if (!cancelled) {
        const message =
          err instanceof ApiError
            ? err.message
            : 'Something went wrong while loading the dashboard.'

        setErrorMessage(message)
        setStatus('error')
      }
    }
  }

  load()

  return () => {
    cancelled = true
  }
}, [])

  const stats = useMemo(() => {
    const counts = {
      total: candidates.length,
      New: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    }

    candidates.forEach((c) => {
      if (counts[c.status] !== undefined) {
        counts[c.status] += 1
      }
    })

    return counts
  }, [candidates])

  const recentCandidates = useMemo(() => {
    return [...candidates]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
  }, [candidates])

  if (status === 'loading') {
    return <Loader label="Loading dashboard..." />
  }

  if (status === 'error') {
    return (
      <Alert type="error" onRetry={loadCandidates}>
        {errorMessage}
      </Alert>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard__stats">
        {STAT_CARDS.map((stat) => (
          <Card key={stat.key} className={`stat-card stat-card--${stat.accent}`}>
            <div className="stat-card__icon">{stat.icon}</div>
            <div>
              <div className="stat-card__value">{stats[stat.key]}</div>
              <div className="stat-card__label">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="dashboard__recent">
        <div className="dashboard__recent-header">
          <h2 className="dashboard__recent-title">Recent Candidates</h2>

          <Link to="/candidates" className="dashboard__view-all">
            View all →
          </Link>
        </div>

        {recentCandidates.length === 0 ? (
          <EmptyState
            title="No candidates yet"
            message="Once candidates are added, the most recent ones will show up here."
            action={
              <Link to="/candidates/add">
                <button className="btn btn--primary">Add Candidate</button>
              </Link>
            }
          />
        ) : (
          <ul className="recent-list">
            {recentCandidates.map((c) => (
              <li key={c.id || c._id} className="recent-list__item">
                <Link
                  to={`/candidates/${c.id || c._id}`}
                  className="recent-list__link"
                >
                  <div className="recent-list__main">
                    <span className="recent-list__name">
                      {c.fullName || c.name}
                    </span>

                    <span className="recent-list__meta">
                      {c.location || '—'} · Applied{' '}
                      {formatDate(c.createdAt)}
                    </span>
                  </div>

                  <StatusBadge status={c.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { candidateService } from "../api/candidateService.js";
import Loader from "../components/Loader.jsx";
import Alert from "../components/Alert.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import CandidateCard from "../components/CandidateCard.jsx";
import "./CandidateList.css";

const STATUS_OPTIONS = ["All", "New", "Interview", "Selected", "Rejected"];

function CandidateList() {
  const navigate = useNavigate();

  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchCandidates();
  }, []);

  async function fetchCandidates() {
    setIsLoading(true);
    setError(null);

    try {
      const data = await candidateService.getAll();

      setCandidates(Array.isArray(data) ? data : data.candidates || []);
    } catch (err) {
      setError(err.message || "Failed to load candidates.");
    } finally {
      setIsLoading(false);
    }
  }

  const filteredCandidates = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return candidates.filter((candidate) => {
      const matchesStatus =
        statusFilter === "All" || candidate.status === statusFilter;

      if (!term) return matchesStatus;

      const matchesSearch =
        candidate.fullName?.toLowerCase().includes(term) ||
        candidate.email?.toLowerCase().includes(term) ||
        candidate.skills?.some((skill) =>
          skill.toLowerCase().includes(term)
        );

      return matchesStatus && matchesSearch;
    });
  }, [candidates, searchTerm, statusFilter]);

  return (
    <div className="candidate-list-page">
      <div className="candidate-list-header">
        <div>
          <h2 className="candidate-list-title">Candidates</h2>

          <p className="candidate-list-subtitle">
            {isLoading
              ? "Loading..."
              : `${filteredCandidates.length} of ${candidates.length} candidates`}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate("/candidates/add")}
        >
          + Add Candidate
        </Button>
      </div>

      <div className="candidate-list-filters">
        <Input
          id="candidate-search"
          placeholder="Search by name, email, or skill..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Input
          id="status-filter"
          as="select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Input>
      </div>

      {isLoading && <Loader label="Loading candidates..." />}

      {!isLoading && error && (
        <div className="candidate-list-error">
          <Alert type="error">{error}</Alert>

          <Button variant="secondary" onClick={fetchCandidates}>
            Retry
          </Button>
        </div>
      )}

      {!isLoading && !error && filteredCandidates.length === 0 && (
        <EmptyState
          message={
            candidates.length === 0
              ? "No candidates yet. Add your first candidate to get started."
              : "No candidates match your search or filter."
          }
          actionLabel={candidates.length === 0 ? "Add Candidate" : undefined}
          onAction={
            candidates.length === 0
              ? () => navigate("/candidates/add")
              : undefined
          }
        />
      )}

      {!isLoading && !error && filteredCandidates.length > 0 && (
        <div className="candidate-table">
          <div className="candidate-table-head">
            <span>Candidate</span>
            <span>Location</span>
            <span>Experience</span>
            <span>Skills</span>
            <span>Status</span>
          </div>

          <div className="candidate-table-body">
            {filteredCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id || candidate._id}
                candidate={candidate}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CandidateList;





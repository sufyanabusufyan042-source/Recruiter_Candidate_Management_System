// src/pages/EditCandidate.jsx
// Existing candidate ki details edit karne ka page.
// URL se :id nikal kar candidate fetch karta hai, phir CandidateForm ko pre-filled data deta hai.

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CandidateForm from "../components/CandidateForm";
import Loader from "../components/Loader";
import Alert from "../components/Alert";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import { candidateService } from "../api/candidateService";
import "./CandidatePageShared.css";

export default function EditCandidate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchCandidate() {
      setLoading(true);
      setLoadError("");
      try {
        const data = await candidateService.getById(id);
        if (isMounted) setCandidate(data);
      } catch (err) {
        if (isMounted) setLoadError(err.message || "Candidate load nahi ho saka.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchCandidate();

    return () => {
      isMounted = false;
    };
  }, [id]);

  async function handleUpdate(candidateData) {
    setSubmitting(true);
    try {
      await candidateService.update(id, { ...candidate, ...candidateData });
      setSuccessMessage("Changes save ho gaye!");

      setTimeout(() => {
        navigate("/candidates");
      }, 1000);
    } catch (err) {
      setSubmitting(false);
      throw err;
    }
  }

  function handleCancelClick() {
    // Confirmation state — kahin user accidentally changes discard na kar de
    setShowCancelConfirm(true);
  }

  function confirmDiscard() {
    setShowCancelConfirm(false);
    navigate("/candidates");
  }

  if (loading) {
    return (
      <div className="candidate-page">
        <Loader message="Candidate load ho raha hai..." />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="candidate-page">
        <Alert type="error">{loadError}</Alert>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="candidate-page">
        <EmptyState
          message="Ye candidate nahi mila."
          actionLabel="Back to List"
          onAction={() => navigate("/candidates")}
        />
      </div>
    );
  }

  return (
    <div className="candidate-page">
      <div className="candidate-page__header">
        <h1 className="candidate-page__title">Edit Candidate</h1>
        <p className="candidate-page__subtitle">{candidate.fullName} ki details update karein.</p>
      </div>

      {successMessage && <Alert type="success">{successMessage}</Alert>}

      <CandidateForm
        mode="edit"
        initialValues={candidate}
        onSubmit={handleUpdate}
        onCancel={handleCancelClick}
        submitting={submitting}
      />

      <ConfirmDialog
        open={showCancelConfirm}
        title="Changes discard karein?"
        message="Aap ke unsaved changes save nahi honge."
        confirmLabel="Discard"
        confirmVariant="danger"
        onConfirm={confirmDiscard}
        onCancel={() => setShowCancelConfirm(false)}
      />
    </div>
  );
}

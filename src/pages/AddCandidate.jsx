// src/pages/AddCandidate.jsx
// Naya candidate add karne ka page.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CandidateForm from "../components/CandidateForm";
import Alert from "../components/Alert";
import { candidateService } from "../api/candidateService";
import "./CandidatePageShared.css";

export default function AddCandidate() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  async function handleAdd(candidateData) {
    setSubmitting(true);
    try {
      const newCandidate = {
        ...candidateData,
        createdAt: new Date().toISOString(),
      };

      await candidateService.create(newCandidate);
      setSuccessMessage("Candidate successfully add ho gaya!");

      // Thoda delay taake user success message dekh sake, phir list page pe le jao
      setTimeout(() => {
        navigate("/candidates");
      }, 1000);
    } catch (err) {
      setSubmitting(false);
      throw err; // CandidateForm isko pakad kar formError mein dikhayega
    }
  }

  function handleCancel() {
    navigate("/candidates");
  }

  return (
    <div className="candidate-page">
      <div className="candidate-page__header">
        <h1 className="candidate-page__title">Add Candidate</h1>
        <p className="candidate-page__subtitle">
          Naye candidate ki details bharein.
        </p>
      </div>

      {successMessage && <Alert type="success">{successMessage}</Alert>}

      <CandidateForm
        mode="add"
        onSubmit={handleAdd}
        onCancel={handleCancel}
        submitting={submitting}
      />
    </div>
  );
}

// src/components/CandidateForm.jsx
// Add aur Edit dono pages isi form ko use karte hain (mode="add" ya mode="edit").
// Isse form JSX aur validation logic sirf ek jagah likhna padta hai.

import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import { validateCandidateForm, isFormValid, VALID_STATUSES } from "../utils/validators";
import { skillsStringToArray, skillsArrayToString } from "../utils/formatters";
import "./CandidateForm.css";

const STATUS_OPTIONS = VALID_STATUSES.map((s) => ({ value: s, label: s }));

const EMPTY_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  education: "",
  experienceYears: "",
  skills: "", // form ke andar hum skills ko comma-separated string ki tarah handle karte hain
  status: "New",
  notes: "",
};

export default function CandidateForm({
  mode = "add", // "add" | "edit"
  initialValues,
  onSubmit, // async function(candidateData)
  onCancel,
  submitting = false,
}) {
  // Agar edit mode hai to initialValues aayenge (skills array hogi, usko string mein convert karte hain)
  const startingValues = initialValues
    ? { ...initialValues, skills: skillsArrayToString(initialValues.skills) }
    : EMPTY_VALUES;

  const [values, setValues] = useState(startingValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    // Sirf usi field ko validate karo jisse user hata (blur) hua hai — better UX
    const fieldErrors = validateCandidateForm({
      ...values,
      skills: skillsStringToArray(values.skills),
    });
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    const candidateData = {
      ...values,
      experienceYears: Number(values.experienceYears),
      skills: skillsStringToArray(values.skills),
    };

    const validationErrors = validateCandidateForm(candidateData);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors)) {
      setFormError("Form mein kuch fields sahi nahi hain. Neeche errors check karein.");
      return;
    }

    try {
      await onSubmit(candidateData);
    } catch (err) {
      setFormError(err.message || "Kuch ghalat ho gaya. Dobara try karein.");
    }
  }

  return (
    <form className="candidate-form" onSubmit={handleSubmit} noValidate>
      {formError && <p className="candidate-form__error">{formError}</p>}

      <div className="candidate-form__grid">
        <Input
          label="Full Name"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.fullName}
          placeholder="e.g. Ayesha Khan"
          required
        />

        <Input
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          placeholder="e.g. ayesha@example.com"
          required
        />

        <Input
          label="Phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.phone}
          placeholder="e.g. 03001234567"
          required
        />

        <Input
          label="Location"
          name="location"
          value={values.location}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.location}
          placeholder="e.g. Lahore"
          required
        />

        <Input
          label="Education"
          name="education"
          value={values.education}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.education}
          placeholder="e.g. BS Computer Science"
          required
        />

        <Input
          label="Experience (years)"
          name="experienceYears"
          type="number"
          value={values.experienceYears}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.experienceYears}
          placeholder="e.g. 2"
          min="0"
          required
        />

        <Input
          label="Status"
          name="status"
          as="select"
          value={values.status}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.status}
          options={STATUS_OPTIONS}
          required
        />

        <Input
          label="Skills (comma-separated)"
          name="skills"
          value={values.skills}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.skills}
          placeholder="e.g. React, Node.js, MongoDB"
          required
        />
      </div>

      <Input
        label="Notes"
        name="notes"
        as="textarea"
        rows={4}
        value={values.notes}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.notes}
        placeholder="Koi additional comments..."
      />

      <div className="candidate-form__actions">
        <Button variant="secondary" type="button" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={submitting}>
          {submitting
            ? mode === "add"
              ? "Adding..."
              : "Saving..."
            : mode === "add"
            ? "Add Candidate"
            : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

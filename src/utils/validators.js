// src/utils/validators.js
// Add/Edit Candidate form ke saare validation rules yahan hain.
// validateCandidateForm() ek object return karta hai jisme har field ki error string hai (agar koi error hai).

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,15}$/;

export const VALID_STATUSES = ["New", "Interview", "Selected", "Rejected"];

export function validateCandidateForm(values) {
  const errors = {};

  // Full Name
  if (!values.fullName || !values.fullName.trim()) {
    errors.fullName = "Full name likhna zaroori hai.";
  } else if (values.fullName.trim().length < 3) {
    errors.fullName = "Full name kam se kam 3 characters ka hona chahiye.";
  }

  // Email
  if (!values.email || !values.email.trim()) {
    errors.email = "Email likhna zaroori hai.";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Sahi email format likhein (e.g. name@example.com).";
  }

  // Phone
  if (!values.phone || !values.phone.trim()) {
    errors.phone = "Phone number likhna zaroori hai.";
  } else if (!PHONE_REGEX.test(values.phone.trim())) {
    errors.phone = "Sahi phone number likhein (7–15 digits).";
  }

  // Location
  if (!values.location || !values.location.trim()) {
    errors.location = "Location likhna zaroori hai.";
  }

  // Education
  if (!values.education || !values.education.trim()) {
    errors.education = "Education likhna zaroori hai.";
  }

  // Experience Years
  if (values.experienceYears === "" || values.experienceYears === null || values.experienceYears === undefined) {
    errors.experienceYears = "Experience (years) likhna zaroori hai.";
  } else if (isNaN(values.experienceYears) || Number(values.experienceYears) < 0) {
    errors.experienceYears = "Experience ek valid non-negative number honi chahiye.";
  }

  // Skills — array honi chahiye aur kam se kam 1 skill honi chahiye
  if (!Array.isArray(values.skills) || values.skills.length === 0) {
    errors.skills = "Kam se kam 1 skill add karein.";
  }

  // Status
  if (!values.status || !VALID_STATUSES.includes(values.status)) {
    errors.status = "Sahi status select karein.";
  }

  return errors;
}

export function isFormValid(errors) {
  return Object.keys(errors).length === 0;
}
// Shared validation helpers. AddCandidate / EditCandidate forms (teammate's
// pages) can import and extend these as needed.

export function isValidEmail(email = "") {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone = "") {
  // Basic PK mobile number check e.g. 03001234567
  return /^0\d{10}$/.test(phone);
}

export function isNonEmpty(value = "") {
  return value.trim().length > 0;
}

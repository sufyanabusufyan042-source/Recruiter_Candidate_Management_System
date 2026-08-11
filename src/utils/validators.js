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

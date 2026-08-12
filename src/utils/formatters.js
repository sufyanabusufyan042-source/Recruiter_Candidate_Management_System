// src/utils/formatters.js

// "React, Node.js, MongoDB" -> ["React", "Node.js", "MongoDB"]
export function skillsStringToArray(skillsString) {
  if (!skillsString) return [];

  return skillsString
    .split(",")
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0);
}

// ["React", "Node.js"] -> "React, Node.js"
export function skillsArrayToString(skillsArray) {
  if (!Array.isArray(skillsArray)) return "";

  return skillsArray.join(", ");
}

// ISO date string -> readable date, e.g. "2026-08-01T10:00:00Z" -> "01 Aug 2026"
export function formatDate(isoString) {
  if (!isoString) return "-";

  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Format experience years
export function formatExperience(years) {
  if (years === undefined || years === null) return "-";
  if (years === 0) return "Fresher";

  return `${years} yr${years > 1 ? "s" : ""}`;
}

// Convert skills array to display string
export function formatSkills(skills = []) {
  return skills.join(", ");
}

// Get first two initials from a full name
export function getInitials(fullName = "") {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
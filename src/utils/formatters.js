// src/utils/formatters.js
// Chhoti helper functions — data ko form ke liye ya display ke liye convert karne ke kaam aati hain.

// "React, Node.js, MongoDB" (comma-separated string) -> ["React", "Node.js", "MongoDB"]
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

// ISO date string -> readable date, e.g. "2026-08-01T10:00:00Z" -> "1 Aug 2026"
export function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

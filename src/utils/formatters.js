// Chhoti chhoti display-formatting helpers — koi bhi page inhe import kar sakta hai.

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

export function formatExperience(years) {
  if (years === undefined || years === null) return "-";
  if (years === 0) return "Fresher";
  return `${years} yr${years > 1 ? "s" : ""}`;
}

export function formatSkills(skills = []) {
  return skills.join(", ");
}

export function getInitials(fullName = "") {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

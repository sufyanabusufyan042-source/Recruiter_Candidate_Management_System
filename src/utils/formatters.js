export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatExperience(years) {
  if (years === undefined || years === null) return '—'
  if (years === 0) return 'Fresh graduate'
  if (years === 1) return '1 year'
  return `${years} years`
}

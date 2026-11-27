// Career start: May 2022. Experience is shown in half-year steps, rounded down,
// and updates itself over time: 4.5 → 5 → 5.5 → 6 …
const START_YEAR = 2022
const START_MONTH = 4 // May (0-based)

export const experienceYears = (now = new Date()) => {
  const months = (now.getFullYear() - START_YEAR) * 12 + (now.getMonth() - START_MONTH)
  return Math.max(0, Math.floor(months / 6) / 2)
}

// "4.5+", "5+", "5.5+" …
export const experienceLabel = (now = new Date()) => `${experienceYears(now)}+`

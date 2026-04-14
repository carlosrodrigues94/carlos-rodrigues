/** First month on the job (June 2019). Month is 0-based per Date. */
export const CAREER_START = new Date(2019, 5, 1);

export interface CareerSpan {
  years: number;
  months: number;
}

/**
 * Whole years and remaining months between two calendar dates
 * (day-of-month aware, non-negative).
 */
export function getCareerSpan(
  from: Date = CAREER_START,
  to: Date = new Date()
): CareerSpan {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  const dayDiff = to.getDate() - from.getDate();
  if (dayDiff < 0) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
  };
}

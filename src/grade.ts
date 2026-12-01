// Course grade = 40% midterm + 60% final, rounded to the nearest integer.
export function finalGrade(midterm: number, final: number): number {
  if ([midterm, final].some((score) => score < 0 || score > 100)) {
    throw new RangeError('score must be between 0 and 100');
  }
  return Math.round(midterm * 0.4 + final * 0.6);
}

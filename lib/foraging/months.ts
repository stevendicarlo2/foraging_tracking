export const MONTHS = [
  { value: 1, short: "Jan", long: "January" },
  { value: 2, short: "Feb", long: "February" },
  { value: 3, short: "Mar", long: "March" },
  { value: 4, short: "Apr", long: "April" },
  { value: 5, short: "May", long: "May" },
  { value: 6, short: "Jun", long: "June" },
  { value: 7, short: "Jul", long: "July" },
  { value: 8, short: "Aug", long: "August" },
  { value: 9, short: "Sep", long: "September" },
  { value: 10, short: "Oct", long: "October" },
  { value: 11, short: "Nov", long: "November" },
  { value: 12, short: "Dec", long: "December" },
] as const;

export function isMonth(value: number): boolean {
  return Number.isInteger(value) && value >= 1 && value <= 12;
}

export function formatMonths(months: number[]): string {
  if (months.length === 12) return "Year-round";
  return MONTHS.filter((month) => months.includes(month.value))
    .map((month) => month.short)
    .join(", ");
}

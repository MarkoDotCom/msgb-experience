const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export function formatYearMonth(ym: string): string {
  const [year, month] = ym.split('-')
  const monthIndex = parseInt(month, 10) - 1
  return `${MONTHS[monthIndex]} ${year}`
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean,
): string {
  const start = formatYearMonth(startDate)
  const end = isCurrent || !endDate ? 'Present' : formatYearMonth(endDate)
  return `${start} – ${end}`
}

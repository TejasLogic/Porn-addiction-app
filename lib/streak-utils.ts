import type { ProgressEntry } from "./types"

export function calculateStreak(entries: ProgressEntry[]): number {
  if (entries.length === 0) return 0

  const sortedEntries = [...entries].sort((a, b) => new Date(b.entry_date).getTime() - new Date(a.entry_date).getTime())

  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].entry_date)
    entryDate.setHours(0, 0, 0, 0)

    const expectedDate = new Date(today)
    expectedDate.setDate(today.getDate() - streak)

    if (entryDate.getTime() === expectedDate.getTime() && sortedEntries[i].status === "success") {
      streak++
    } else {
      break
    }
  }

  return streak
}

export function getDaysRemaining(currentStreak: number, goal: number): number {
  return Math.max(0, goal - currentStreak)
}

export function getMonthlyStats(entries: ProgressEntry[]): number[] {
  const currentYear = new Date().getFullYear()
  const monthlyData = Array(12).fill(0)

  entries.forEach((entry) => {
    const date = new Date(entry.entry_date)
    if (date.getFullYear() === currentYear && entry.status === "success") {
      const month = date.getMonth()
      monthlyData[month]++
    }
  })

  const maxDays = Math.max(...monthlyData, 1)
  return monthlyData.map((days) => (days / maxDays) * 100)
}

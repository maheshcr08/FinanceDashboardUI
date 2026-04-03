import {
  eachDayOfInterval,
  endOfMonth,
  format,
  isWithinInterval,
  parseISO,
  startOfMonth,
  subMonths,
} from 'date-fns'
import type { Transaction } from '../types/finance'

export function totals(transactions: Transaction[]) {
  let income = 0
  let expense = 0
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount
    else expense += t.amount
  }
  return { income, expense, balance: income - expense }
}

export function expensesByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export function cumulativeBalanceByDay(transactions: Transaction[]) {
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )
  if (sorted.length === 0) return [] as { date: string; balance: number }[]

  const start = parseISO(sorted[0].date)
  const end = parseISO(sorted[sorted.length - 1].date)
  const days = eachDayOfInterval({ start, end })
  const byDay = new Map<string, Transaction[]>()
  for (const t of sorted) {
    const list = byDay.get(t.date) ?? []
    list.push(t)
    byDay.set(t.date, list)
  }

  let running = 0
  return days.map((d) => {
    const key = format(d, 'yyyy-MM-dd')
    const dayTx = byDay.get(key) ?? []
    for (const t of dayTx) {
      running += t.type === 'income' ? t.amount : -t.amount
    }
    return { date: key, balance: running }
  })
}

export function highestExpenseCategory(transactions: Transaction[]) {
  const by = expensesByCategory(transactions)
  if (by.length === 0) return null
  return by[0]
}

export function compareLastTwoMonths(transactions: Transaction[]) {
  const now = new Date()
  const thisStart = startOfMonth(now)
  const thisEnd = endOfMonth(now)
  const prevStart = startOfMonth(subMonths(now, 1))
  const prevEnd = endOfMonth(subMonths(now, 1))

  let thisExp = 0
  let prevExp = 0
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    const d = parseISO(t.date)
    if (isWithinInterval(d, { start: thisStart, end: thisEnd })) thisExp += t.amount
    if (isWithinInterval(d, { start: prevStart, end: prevEnd })) prevExp += t.amount
  }
  const delta = prevExp === 0 ? null : ((thisExp - prevExp) / prevExp) * 100
  return { thisMonth: thisExp, previousMonth: prevExp, percentChange: delta }
}

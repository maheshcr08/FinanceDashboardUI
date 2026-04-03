import type { Transaction } from '../types/finance'

export type SortField = 'date' | 'amount'
export type SortDir = 'asc' | 'desc'

export function filterAndSortTransactions(
  transactions: Transaction[],
  opts: {
    category: string | 'all'
    type: 'all' | 'income' | 'expense'
    search: string
    sortBy: SortField
    sortDir: SortDir
  },
) {
  const q = opts.search.trim().toLowerCase()
  let list = transactions.filter((t) => {
    if (opts.type !== 'all' && t.type !== opts.type) return false
    if (opts.category !== 'all' && t.category !== opts.category) return false
    if (!q) return true
    return (
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.amount.toString().includes(q)
    )
  })

  list = [...list].sort((a, b) => {
    const mul = opts.sortDir === 'asc' ? 1 : -1
    if (opts.sortBy === 'amount') return (a.amount - b.amount) * mul
    return (new Date(a.date).getTime() - new Date(b.date).getTime()) * mul
  })
  return list
}

export function uniqueCategories(transactions: Transaction[]) {
  return [...new Set(transactions.map((t) => t.category))].sort()
}

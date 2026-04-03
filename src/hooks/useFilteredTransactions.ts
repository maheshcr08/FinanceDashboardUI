import { useMemo } from 'react'
import { filterAndSortTransactions } from '../lib/filters'
import { useFinanceStore } from '../store/useFinanceStore'

export function useFilteredTransactions() {
  const transactions = useFinanceStore((s) => s.transactions)
  const filterCategory = useFinanceStore((s) => s.filterCategory)
  const filterType = useFinanceStore((s) => s.filterType)
  const searchQuery = useFinanceStore((s) => s.searchQuery)
  const sortBy = useFinanceStore((s) => s.sortBy)
  const sortDir = useFinanceStore((s) => s.sortDir)

  return useMemo(
    () =>
      filterAndSortTransactions(transactions, {
        category: filterCategory,
        type: filterType,
        search: searchQuery,
        sortBy,
        sortDir,
      }),
    [transactions, filterCategory, filterType, searchQuery, sortBy, sortDir],
  )
}

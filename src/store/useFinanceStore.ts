import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { fetchTransactionsMock } from '../api/mockClient'
import { DEMO_TRANSACTIONS } from '../data/seed'
import type { SortDir, SortField } from '../lib/filters'
import type { Transaction, TransactionType, UserRole } from '../types/finance'

export type ThemeMode = 'light' | 'dark'

type FinanceState = {
  transactions: Transaction[]
  role: UserRole
  theme: ThemeMode
  filterCategory: string | 'all'
  filterType: 'all' | TransactionType
  searchQuery: string
  sortBy: SortField
  sortDir: SortDir
  syncLoading: boolean
  setRole: (role: UserRole) => void
  setTheme: (theme: ThemeMode) => void
  setFilterCategory: (v: string | 'all') => void
  setFilterType: (v: 'all' | TransactionType) => void
  setSearchQuery: (v: string) => void
  setSort: (by: SortField, dir?: SortDir) => void
  addTransaction: (t: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, 'id'>>) => void
  deleteTransaction: (id: string) => void
  resetToDemo: () => void
  syncFromMockApi: () => Promise<void>
}

const cloneDemo = () => DEMO_TRANSACTIONS.map((t) => ({ ...t }))

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: cloneDemo(),
      role: 'viewer',
      theme: 'light',
      filterCategory: 'all',
      filterType: 'all',
      searchQuery: '',
      sortBy: 'date',
      sortDir: 'desc',
      syncLoading: false,

      setRole: (role) => set({ role }),
      setTheme: (theme) => set({ theme }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setFilterType: (filterType) => set({ filterType }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSort: (sortBy, sortDir) =>
        set((s) => {
          if (sortDir) return { sortBy, sortDir }
          if (s.sortBy === sortBy) {
            return { sortDir: s.sortDir === 'desc' ? 'asc' : 'desc' }
          }
          return { sortBy, sortDir: 'desc' }
        }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [{ ...t, id: crypto.randomUUID() }, ...s.transactions],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch } : x,
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetToDemo: () => set({ transactions: cloneDemo() }),

      syncFromMockApi: async () => {
        set({ syncLoading: true })
        try {
          const data = await fetchTransactionsMock()
          set({ transactions: data })
        } finally {
          set({ syncLoading: false })
        }
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
        filterCategory: s.filterCategory,
        filterType: s.filterType,
        searchQuery: s.searchQuery,
        sortBy: s.sortBy,
        sortDir: s.sortDir,
      }),
    },
  ),
)

export function applyThemeClass(theme: ThemeMode) {
  const root = document.documentElement
  if (theme === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}

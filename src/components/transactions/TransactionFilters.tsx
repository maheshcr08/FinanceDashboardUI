import { useFinanceStore } from '../../store/useFinanceStore'
import { uniqueCategories } from '../../lib/filters'

export function TransactionFilters() {
  const transactions = useFinanceStore((s) => s.transactions)
  const filterCategory = useFinanceStore((s) => s.filterCategory)
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory)
  const filterType = useFinanceStore((s) => s.filterType)
  const setFilterType = useFinanceStore((s) => s.setFilterType)
  const searchQuery = useFinanceStore((s) => s.searchQuery)
  const setSearchQuery = useFinanceStore((s) => s.setSearchQuery)

  const categories = uniqueCategories(transactions)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-0 flex-1 sm:max-w-xs">
        <label htmlFor="tx-search" className="mb-1 block text-xs font-medium text-zinc-500">
          Search
        </label>
        <input
          id="tx-search"
          type="search"
          placeholder="Description, category, amount…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>
      <div>
        <label htmlFor="tx-type" className="mb-1 block text-xs font-medium text-zinc-500">
          Type
        </label>
        <select
          id="tx-type"
          value={filterType}
          onChange={(e) =>
            setFilterType(e.target.value as 'all' | 'income' | 'expense')
          }
          className="w-full min-w-[8rem] rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:bg-zinc-900 dark:text-zinc-100 sm:w-auto"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div>
        <label htmlFor="tx-cat" className="mb-1 block text-xs font-medium text-zinc-500">
          Category
        </label>
        <select
          id="tx-cat"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as typeof filterCategory)}
          className="w-full min-w-[8rem] rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:bg-zinc-900 dark:text-zinc-100 sm:w-auto"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

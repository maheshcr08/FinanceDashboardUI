import { useState } from 'react'
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions'
import { formatCurrency, formatShortDate } from '../../lib/format'
import { useFinanceStore } from '../../store/useFinanceStore'
import type { Transaction } from '../../types/finance'
import { TransactionModal } from './TransactionModal'

export function TransactionTable() {
  const role = useFinanceStore((s) => s.role)
  const setSort = useFinanceStore((s) => s.setSort)
  const sortBy = useFinanceStore((s) => s.sortBy)
  const sortDir = useFinanceStore((s) => s.sortDir)
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
  const allCount = useFinanceStore((s) => s.transactions.length)

  const filtered = useFilteredTransactions()
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<
    { type: 'create' } | { type: 'edit'; transaction: Transaction } | null
  >(null)

  const openCreate = () => {
    setModalMode({ type: 'create' })
    setModalOpen(true)
  }

  const openEdit = (t: Transaction) => {
    setModalMode({ type: 'edit', transaction: t })
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setModalMode(null)
  }

  const sortIndicator = (field: 'date' | 'amount') =>
    sortBy === field ? (sortDir === 'asc' ? '↑' : '↓') : ''

  return (
    <section
      id="transactions"
      className="scroll-mt-24 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Transactions
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {filtered.length === allCount
              ? `${allCount} total`
              : `${filtered.length} shown · ${allCount} total`}
          </p>
        </div>
        {role === 'admin' && (
          <button
            type="button"
            onClick={openCreate}
            className="rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-110 hover:shadow-lg active:scale-[0.97]"
          >
            Add transaction
          </button>
        )}
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--color-border)]">
        {filtered.length === 0 ? (
          <div className="animate-motion-fade-in flex flex-col items-center justify-center gap-2 px-4 py-16 text-center">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {allCount === 0
                ? 'No transactions yet'
                : 'No matches for your filters'}
            </p>
            <p className="max-w-sm text-xs text-zinc-500">
              {allCount === 0
                ? 'Use “Add transaction” as Admin, sync mock data, or reset the demo dataset.'
                : 'Try clearing search or setting filters to “All”.'}
            </p>
          </div>
        ) : (
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-zinc-50/80 dark:bg-zinc-900/50">
                <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-md px-1 py-0.5 transition-colors duration-200 hover:bg-zinc-100 hover:text-[var(--color-accent)] dark:hover:bg-zinc-800"
                    onClick={() => setSort('date')}
                  >
                    Date {sortIndicator('date')}
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">
                  Description
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">
                  Category
                </th>
                <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">
                  Type
                </th>
                <th className="px-4 py-3 text-right font-semibold text-zinc-700 dark:text-zinc-300">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-md px-1 py-0.5 transition-colors duration-200 hover:bg-zinc-100 hover:text-[var(--color-accent)] dark:hover:bg-zinc-800"
                    onClick={() => setSort('amount')}
                  >
                    Amount {sortIndicator('amount')}
                  </button>
                </th>
                {role === 'admin' && (
                  <th className="px-4 py-3 text-right font-semibold text-zinc-700 dark:text-zinc-300">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, rowIndex) => (
                <tr
                  key={t.id}
                  className="animate-motion-table-row border-b border-[var(--color-border)] transition-colors duration-200 hover:bg-zinc-50/60 dark:hover:bg-zinc-900/30"
                  style={{
                    animationDelay: `${Math.min(rowIndex, 24) * 38}ms`,
                    animationFillMode: 'both',
                  }}
                >
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {formatShortDate(t.date)}
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-zinc-800 dark:text-zinc-200">
                    {t.description}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{t.category}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`tx-type-badge inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.type === 'income'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                      }`}
                      style={{
                        animationDelay: `${Math.min(rowIndex, 24) * 38 + 70}ms`,
                      }}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      t.type === 'income'
                        ? 'text-[var(--color-income)]'
                        : 'text-[var(--color-expense)]'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatCurrency(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(t)}
                        className="mr-2 text-xs font-medium text-[var(--color-accent)] transition-opacity duration-150 hover:opacity-80 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Delete this transaction?')) deleteTransaction(t.id)
                        }}
                        className="text-xs font-medium text-rose-600 transition-opacity duration-150 hover:opacity-80 hover:underline dark:text-rose-400"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionModal open={modalOpen} mode={modalMode} onClose={closeModal} />
    </section>
  )
}

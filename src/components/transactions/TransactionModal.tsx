import { useEffect, useRef, useState } from 'react'
import type { Transaction, TransactionType } from '../../types/finance'
import { useFinanceStore } from '../../store/useFinanceStore'

type Mode = { type: 'create' } | { type: 'edit'; transaction: Transaction }

const defaultForm = () => ({
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  category: '',
  type: 'expense' as TransactionType,
  description: '',
})

export function TransactionModal({
  open,
  mode,
  onClose,
}: {
  open: boolean
  mode: Mode | null
  onClose: () => void
}) {
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [form, setForm] = useState(defaultForm)

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    if (open) {
      if (mode?.type === 'edit') {
        const t = mode.transaction
        setForm({
          date: t.date,
          amount: String(t.amount),
          category: t.category,
          type: t.type,
          description: t.description,
        })
      } else {
        setForm(defaultForm())
      }
      el.showModal()
    } else {
      el.close()
    }
  }, [open, mode])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(form.amount)
    if (!form.category.trim() || !form.description.trim() || Number.isNaN(amount) || amount <= 0) {
      return
    }
    const payload = {
      date: form.date,
      amount,
      category: form.category.trim(),
      type: form.type,
      description: form.description.trim(),
    }
    if (mode?.type === 'edit') {
      updateTransaction(mode.transaction.id, payload)
    } else {
      addTransaction(payload)
    }
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="tx-dialog w-[min(100%,28rem)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-0 text-zinc-900 shadow-2xl dark:text-zinc-100"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-6 animate-motion-fade-in [animation-delay:80ms] [animation-fill-mode:both]"
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold">
            {mode?.type === 'edit' ? 'Edit transaction' : 'Add transaction'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-500">Date</span>
            <input
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 dark:bg-zinc-900"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-500">Amount</span>
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 dark:bg-zinc-900"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Type</span>
          <select
            value={form.type}
            onChange={(e) =>
              setForm((f) => ({ ...f, type: e.target.value as TransactionType }))
            }
            className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 dark:bg-zinc-900"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Category</span>
          <input
            required
            type="text"
            placeholder="e.g. Food, Salary"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 dark:bg-zinc-900"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Description</span>
          <input
            required
            type="text"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 dark:bg-zinc-900"
          />
        </label>

        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            {mode?.type === 'edit' ? 'Save' : 'Add'}
          </button>
        </div>
      </form>
    </dialog>
  )
}

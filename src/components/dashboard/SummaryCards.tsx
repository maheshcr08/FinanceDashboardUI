import { formatCurrency } from '../../lib/format'
import { totals } from '../../lib/aggregates'
import { useFinanceStore } from '../../store/useFinanceStore'

export function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions)
  const { income, expense, balance } = totals(transactions)
  const empty = transactions.length === 0

  const cards = [
    {
      label: 'Total balance',
      value: formatCurrency(balance),
      hint: empty ? 'No activity yet' : 'Income minus expenses',
      accent: 'text-[var(--color-accent)]',
      bg: 'bg-[var(--color-accent-muted)]',
    },
    {
      label: 'Income',
      value: formatCurrency(income),
      hint: empty ? '—' : 'All credited amounts',
      accent: 'text-[var(--color-income)]',
      bg: 'bg-emerald-500/10 dark:bg-emerald-400/10',
    },
    {
      label: 'Expenses',
      value: formatCurrency(expense),
      hint: empty ? '—' : 'All debited amounts',
      accent: 'text-[var(--color-expense)]',
      bg: 'bg-rose-500/10 dark:bg-rose-400/10',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <article
          key={c.label}
          className={`animate-motion-fade-up rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 shadow-[var(--shadow-card)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] ${c.bg}`}
          style={{ animationDelay: `${100 + i * 90}ms`, animationFillMode: 'both' }}
        >
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{c.label}</p>
          <p className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${c.accent}`}>
            {empty && c.label !== 'Total balance' ? '—' : c.value}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">{c.hint}</p>
        </article>
      ))}
    </div>
  )
}

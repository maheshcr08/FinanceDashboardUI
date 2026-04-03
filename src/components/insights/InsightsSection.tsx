import { compareLastTwoMonths, highestExpenseCategory, totals } from '../../lib/aggregates'
import { formatCurrency } from '../../lib/format'
import { useFinanceStore } from '../../store/useFinanceStore'

export function InsightsSection() {
  const transactions = useFinanceStore((s) => s.transactions)
  const top = highestExpenseCategory(transactions)
  const cmp = compareLastTwoMonths(transactions)
  const { income, expense } = totals(transactions)
  const empty = transactions.length === 0

  const savingsRate =
    income > 0 ? Math.round(((income - expense) / income) * 100) : null

  let observation = 'Your income and expenses are balanced this period.'
  if (savingsRate !== null) {
    if (savingsRate >= 30) observation = 'You are saving a healthy portion of income.'
    else if (savingsRate < 10) observation = 'Expenses are eating most of your income — worth a review.'
  }

  return (
    <section
      id="insights"
      className="scroll-mt-24 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg sm:p-6"
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Insights</h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Quick takeaways from your current dataset
      </p>

      {empty ? (
        <p className="mt-8 text-center text-sm text-zinc-500">
          Insights will appear once you have transactions.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li
            className="animate-motion-fade-up rounded-xl border border-[var(--color-border)] bg-zinc-50/50 p-4 transition-transform duration-200 hover:-translate-y-0.5 dark:bg-zinc-900/40"
            style={{ animationDelay: '180ms', animationFillMode: 'both' }}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Top spending category
            </p>
            <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {top ? top.name : '—'}
            </p>
            <p className="mt-1 text-sm text-[var(--color-expense)]">
              {top ? formatCurrency(top.value) + ' total expenses' : 'No expenses recorded'}
            </p>
          </li>

          <li
            className="animate-motion-fade-up rounded-xl border border-[var(--color-border)] bg-zinc-50/50 p-4 transition-transform duration-200 hover:-translate-y-0.5 dark:bg-zinc-900/40"
            style={{ animationDelay: '240ms', animationFillMode: 'both' }}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Month over month
            </p>
            <p className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {formatCurrency(cmp.thisMonth)} this month
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              vs {formatCurrency(cmp.previousMonth)} last month
              {cmp.percentChange !== null && (
                <span
                  className={
                    cmp.percentChange > 0
                      ? ' ml-1 text-rose-600 dark:text-rose-400'
                      : cmp.percentChange < 0
                        ? ' ml-1 text-emerald-600 dark:text-emerald-400'
                        : ''
                  }
                >
                  ({cmp.percentChange > 0 ? '+' : ''}
                  {cmp.percentChange.toFixed(0)}%)
                </span>
              )}
            </p>
          </li>

          <li
            className="animate-motion-fade-up rounded-xl border border-[var(--color-border)] bg-zinc-50/50 p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:col-span-2 lg:col-span-1 dark:bg-zinc-900/40"
            style={{ animationDelay: '300ms', animationFillMode: 'both' }}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Observation
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
              {observation}
              {savingsRate !== null && (
                <span className="mt-2 block text-zinc-500">
                  Approx. savings rate: <strong>{savingsRate}%</strong> of income.
                </span>
              )}
            </p>
          </li>
        </ul>
      )}
    </section>
  )
}

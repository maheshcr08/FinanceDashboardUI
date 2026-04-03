import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { expensesByCategory } from '../../lib/aggregates'
import { formatCurrency } from '../../lib/format'
import { useFinanceStore } from '../../store/useFinanceStore'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const COLORS = [
  'oklch(0.55 0.2 25)',
  'oklch(0.55 0.18 45)',
  'oklch(0.55 0.16 85)',
  'oklch(0.55 0.14 155)',
  'oklch(0.55 0.18 220)',
  'oklch(0.55 0.2 260)',
  'oklch(0.52 0.12 300)',
]

export function SpendingByCategory() {
  const reduceMotion = usePrefersReducedMotion()
  const transactions = useFinanceStore((s) => s.transactions)
  const data = expensesByCategory(transactions)

  if (data.length === 0) {
    return (
      <div className="animate-motion-fade-in flex h-64 items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-sm text-zinc-500">
        No expense categories yet — spending breakdown will appear here.
      </div>
    )
  }

  return (
    <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg sm:p-6">
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Spending by category
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Share of total expenses in your dataset
      </p>
      <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="h-56 w-full min-w-0 lg:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
                isAnimationActive={!reduceMotion}
                animationDuration={950}
                animationEasing="ease-out"
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  const p = payload[0].payload as { name: string; value: number }
                  return (
                    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm shadow-lg">
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">{p.name}</p>
                      <p className="text-[var(--color-expense)]">{formatCurrency(p.value)}</p>
                    </div>
                  )
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="flex flex-1 flex-col gap-2 text-sm">
          {data.map((row, i) => (
            <li
              key={row.name}
              className="animate-motion-fade-up flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] px-3 py-2 transition-colors duration-200 hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
              style={{ animationDelay: `${150 + i * 55}ms`, animationFillMode: 'both' }}
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{row.name}</span>
              </span>
              <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
                {formatCurrency(row.value)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

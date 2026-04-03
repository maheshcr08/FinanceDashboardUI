import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format } from 'date-fns'
import { cumulativeBalanceByDay } from '../../lib/aggregates'
import { formatCurrency } from '../../lib/format'
import { useFinanceStore } from '../../store/useFinanceStore'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function BalanceTrend() {
  const reduceMotion = usePrefersReducedMotion()
  const transactions = useFinanceStore((s) => s.transactions)
  const data = cumulativeBalanceByDay(transactions)

  if (data.length === 0) {
    return (
      <div className="animate-motion-fade-in flex h-64 items-center justify-center rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-sm text-zinc-500">
        Add transactions to see your balance trend over time.
      </div>
    )
  }

  const chartData = data.map((d) => ({
    ...d,
    label: format(new Date(d.date + 'T12:00:00'), 'MMM d'),
  }))

  return (
    <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-lg sm:p-6">
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Balance trend
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Cumulative net balance by day across your history
      </p>
      <div className="mt-4 h-64 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.55 0.2 260)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="oklch(0.55 0.2 260)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-zinc-200 dark:stroke-zinc-700" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: 'currentColor' }}
              className="text-zinc-500"
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 11, fill: 'currentColor' }}
              className="text-zinc-500"
              tickFormatter={(v) => `$${Number(v) >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const row = payload[0].payload as { date: string; balance: number }
                return (
                  <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm shadow-lg">
                    <p className="text-zinc-500">{row.date}</p>
                    <p className="font-semibold text-[var(--color-accent)]">
                      {formatCurrency(row.balance)}
                    </p>
                  </div>
                )
              }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="oklch(0.55 0.2 260)"
              strokeWidth={2}
              fill="url(#balFill)"
              isAnimationActive={!reduceMotion}
              animationDuration={1100}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

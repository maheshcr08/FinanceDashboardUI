import { useFinanceStore, applyThemeClass } from '../../store/useFinanceStore'
import { exportTransactionsCsv, exportTransactionsJson } from '../../lib/exportData'

const nav = [
  { href: '#overview', label: 'Overview' },
  { href: '#transactions', label: 'Transactions' },
  { href: '#insights', label: 'Insights' },
]

export function Header() {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.setRole)
  const theme = useFinanceStore((s) => s.theme)
  const setTheme = useFinanceStore((s) => s.setTheme)
  const transactions = useFinanceStore((s) => s.transactions)
  const syncLoading = useFinanceStore((s) => s.syncLoading)
  const syncFromMockApi = useFinanceStore((s) => s.syncFromMockApi)
  const resetToDemo = useFinanceStore((s) => s.resetToDemo)

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    applyThemeClass(next)
  }

  return (
    <header className="animate-motion-fade-down sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)]/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-6">
          <a href="#overview" className="group flex items-center gap-2">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-muted)] text-lg font-bold text-[var(--color-accent)] transition-transform duration-200 group-hover:scale-105"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              F
            </span>
            <span
              className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Finance
            </span>
          </a>
          <nav className="flex flex-wrap gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-lg px-3 py-1.5 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-[var(--color-accent)] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  aria-hidden
                />
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="sr-only sm:not-sr-only sm:inline">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'viewer' | 'admin')}
              className="cursor-pointer rounded-lg border border-[var(--color-border)] bg-white px-2 py-2 text-zinc-900 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] dark:bg-zinc-900 dark:text-zinc-100"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition-all duration-200 hover:border-zinc-300 hover:shadow active:scale-[0.98] dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
            aria-label={theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>

          <button
            type="button"
            disabled={syncLoading}
            onClick={() => void syncFromMockApi()}
            className={`relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-medium text-zinc-800 shadow-sm transition-all duration-200 hover:border-[var(--color-accent)] enabled:hover:text-[var(--color-accent)] disabled:opacity-50 dark:bg-zinc-900 dark:text-zinc-200 ${syncLoading ? 'tx-sync-shimmer' : ''} active:scale-[0.98]`}
          >
            {syncLoading ? 'Syncing…' : 'Mock sync'}
          </button>

          <button
            type="button"
            onClick={resetToDemo}
            className="rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-zinc-500 underline-offset-4 transition-colors duration-200 hover:text-zinc-800 hover:underline dark:hover:text-zinc-300"
          >
            Reset demo
          </button>

          <div className="relative flex gap-1">
            <button
              type="button"
              onClick={() => exportTransactionsCsv(transactions)}
              className="rounded-lg bg-[var(--color-accent)] px-3 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-110 hover:shadow-lg active:scale-[0.97]"
            >
              CSV
            </button>
            <button
              type="button"
              onClick={() => exportTransactionsJson(transactions)}
              className="rounded-lg border border-[var(--color-accent)] bg-transparent px-3 py-2 text-sm font-semibold text-[var(--color-accent)] transition-all duration-200 hover:bg-[var(--color-accent-muted)] active:scale-[0.97]"
            >
              JSON
            </button>
          </div>
        </div>
      </div>
      {role === 'viewer' && (
        <p className="animate-motion-fade-in border-t border-[var(--color-border)] bg-zinc-50 px-4 py-2 text-center text-xs text-zinc-600 dark:bg-zinc-900/50 dark:text-zinc-400 sm:px-6">
          Viewing as <strong>Viewer</strong> — add and edit actions are hidden.
        </p>
      )}
    </header>
  )
}

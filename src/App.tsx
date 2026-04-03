import { useEffect } from 'react'
import { Header } from './components/layout/Header'
import { SummaryCards } from './components/dashboard/SummaryCards'
import { BalanceTrend } from './components/dashboard/BalanceTrend'
import { SpendingByCategory } from './components/dashboard/SpendingByCategory'
import { TransactionFilters } from './components/transactions/TransactionFilters'
import { TransactionTable } from './components/transactions/TransactionTable'
import { InsightsSection } from './components/insights/InsightsSection'
import { RevealOnScroll } from './components/motion/RevealOnScroll'
import { applyThemeClass, useFinanceStore } from './store/useFinanceStore'

function App() {
  const theme = useFinanceStore((s) => s.theme)
  const syncLoading = useFinanceStore((s) => s.syncLoading)

  useEffect(() => {
    applyThemeClass(theme)
  }, [theme])

  useEffect(() => {
    return useFinanceStore.persist.onFinishHydration(() => {
      applyThemeClass(useFinanceStore.getState().theme)
    })
  }, [])

  return (
    <div className="min-h-svh pb-16">
      <Header />

      <main className="relative mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
        {syncLoading && (
          <div
            className="tx-sync-veil absolute inset-0 z-[5] cursor-wait rounded-2xl bg-zinc-400/15 backdrop-blur-[2px] dark:bg-black/30"
            aria-busy="true"
            aria-label="Syncing data"
          />
        )}
        <section id="overview" className="scroll-mt-24 space-y-8">
          <div
            className="animate-motion-fade-up"
            style={{ animationDelay: '40ms', animationFillMode: 'both' }}
          >
            <h1
              className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Overview
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Track balances, cash flow, and where your money goes — tuned for clarity on any
              screen size.
            </p>
          </div>
          <SummaryCards />
          <div className="grid gap-6 lg:grid-cols-2">
            <RevealOnScroll className="min-w-0">
              <BalanceTrend />
            </RevealOnScroll>
            <RevealOnScroll className="min-w-0" delayMs={100}>
              <SpendingByCategory />
            </RevealOnScroll>
          </div>
        </section>

        <RevealOnScroll className="space-y-4" delayMs={50}>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Filter &amp; explore
          </h2>
          <TransactionFilters />
        </RevealOnScroll>

        <RevealOnScroll>
          <TransactionTable />
        </RevealOnScroll>
        <RevealOnScroll delayMs={70}>
          <InsightsSection />
        </RevealOnScroll>
      </main>

      <RevealOnScroll className="border-t border-[var(--color-border)]" rootMargin="0px 0px 0px 0px">
        <footer className="py-6 text-center text-xs text-zinc-500">
          Finance Dashboard — demo UI with mock data, local persistence, and simulated roles.
        </footer>
      </RevealOnScroll>
    </div>
  )
}

export default App

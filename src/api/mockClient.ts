import { DEMO_TRANSACTIONS } from '../data/seed'
import type { Transaction } from '../types/finance'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Simulated remote fetch — returns the demo dataset after a short delay.
 */
export async function fetchTransactionsMock(): Promise<Transaction[]> {
  await delay(550 + Math.random() * 400)
  return DEMO_TRANSACTIONS.map((t) => ({ ...t }))
}

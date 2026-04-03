import type { Transaction } from '../types/finance'

export function exportTransactionsJson(transactions: Transaction[]) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `transactions-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function exportTransactionsCsv(transactions: Transaction[]) {
  const header = 'id,date,amount,category,type,description'
  const rows = transactions.map((t) =>
    [t.id, t.date, t.amount, t.category, t.type, `"${t.description.replace(/"/g, '""')}"`].join(
      ',',
    ),
  )
  const csv = [header, ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

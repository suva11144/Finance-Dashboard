export function exportFintrackCsv(transactions) {
  const header = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const escape = (s) => `"${String(s).replace(/"/g, '""')}"`
  const lines = [
    header.join(','),
    ...transactions.map((t) =>
      [
        t.date,
        escape(t.description),
        escape(t.category),
        t.type,
        t.amount,
      ].join(','),
    ),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}

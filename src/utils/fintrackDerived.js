function monthKey(dateStr) {
  return dateStr.slice(0, 7)
}

export function computeFintrackStats(transactions) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0)
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0)
  const balance = income - expenses
  const rate =
    income > 0 ? ((income - expenses) / income * 100).toFixed(1) : '0.0'
  return { income, expenses, balance, rate }
}

export function categoryBreakdown(transactions) {
  const map = {}
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export function filterFintrackTransactions(
  transactions,
  { search, filterCategory, filterType, sortField, sortDir },
) {
  let list = [...transactions]
  if (search) {
    const q = search.toLowerCase()
    list = list.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    )
  }
  if (filterCategory !== 'all') {
    list = list.filter((t) => t.category === filterCategory)
  }
  if (filterType !== 'all') {
    list = list.filter((t) => t.type === filterType)
  }
  list.sort((a, b) => {
    let av = a[sortField]
    let bv = b[sortField]
    if (sortField === 'date') {
      av = new Date(av)
      bv = new Date(bv)
    }
    if (sortField === 'amount') {
      av = +av
      bv = +bv
    }
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : av < bv ? 1 : -1
  })
  return list
}

export function expensesForMonth(transactions, yearMonth) {
  return transactions
    .filter((t) => t.type === 'expense' && monthKey(t.date) === yearMonth)
    .reduce((s, t) => s + t.amount, 0)
}

/** curent vs prvious calndar month expense totals */
export function monthOverMonthExpenses(transactions) {
  const now = new Date()
  const thisYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const prevYm = `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`
  const current = expensesForMonth(transactions, thisYm)
  const previous = expensesForMonth(transactions, prevYm)
  let pct = 0
  if (previous > 0) {
    pct = +(((current - previous) / previous) * 100).toFixed(1)
  }
  return {
    current,
    previous,
    pct,
    thisYm,
    prevYm,
    hasPrevious: previous > 0,
  }
}

export function topFiveExpenses(transactions) {
  return [...transactions]
    .filter((t) => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)
}

export function allFintrackCategories(transactions) {
  const set = new Set()
  transactions.forEach((t) => set.add(t.category))
  return Array.from(set).sort()
}

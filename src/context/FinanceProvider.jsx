import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { FinanceContext } from './financeContext'
import {
  balanceTrendFromMonthly,
  seedFintrackTransactions,
  MONTHLY,
} from '../data/fintrackSeed'
import {
  allFintrackCategories,
  categoryBreakdown,
  computeFintrackStats,
  filterFintrackTransactions,
  monthOverMonthExpenses,
  topFiveExpenses,
} from '../utils/fintrackDerived'

const STORAGE_KEY = 'finance-dashboard-fintrack-v1'

const defaultUi = {
  role: 'admin',
  activeTab: 'dashboard',
  filterCategory: 'all',
  filterType: 'all',
  searchQuery: '',
  sortField: 'date',
  sortDir: 'desc',
}

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!Array.isArray(data.transactions)) return null
    return data
  } catch {
    return null
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload }
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] }
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          String(t.id) === String(action.payload.id) ? action.payload : t,
        ),
      }
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(
          (t) => String(t.id) !== String(action.payload),
        ),
      }
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    case 'SET_TAB':
      return { ...state, activeTab: action.payload }
    case 'SET_FILTER_CATEGORY':
      return { ...state, filterCategory: action.payload }
    case 'SET_FILTER_TYPE':
      return { ...state, filterType: action.payload }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'TOGGLE_SORT': {
      const k = action.payload
      if (state.sortField === k) {
        return {
          ...state,
          sortDir: state.sortDir === 'asc' ? 'desc' : 'asc',
        }
      }
      return { ...state, sortField: k, sortDir: 'desc' }
    }
    case 'RESET_DATA':
      return { ...state, transactions: seedFintrackTransactions() }
    default:
      return state
  }
}

function getInitialState() {
  const saved = loadPersisted()
  if (saved) {
    return {
      transactions:
        saved.transactions.length > 0
          ? saved.transactions
          : seedFintrackTransactions(),
      role: saved.role === 'viewer' ? 'viewer' : 'admin',
      activeTab: ['dashboard', 'transactions', 'insights'].includes(
        saved.activeTab,
      )
        ? saved.activeTab
        : 'dashboard',
      filterCategory: saved.filterCategory ?? 'all',
      filterType: saved.filterType ?? 'all',
      searchQuery: saved.searchQuery ?? '',
      sortField: saved.sortField ?? 'date',
      sortDir: saved.sortDir === 'asc' ? 'asc' : 'desc',
    }
  }
  return {
    transactions: seedFintrackTransactions(),
    ...defaultUi,
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState)

  const {
    transactions,
    role,
    activeTab,
    filterCategory,
    filterType,
    searchQuery,
    sortField,
    sortDir,
  } = state

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        transactions,
        role,
        activeTab,
        filterCategory,
        filterType,
        searchQuery,
        sortField,
        sortDir,
      }),
    )
  }, [
    transactions,
    role,
    activeTab,
    filterCategory,
    filterType,
    searchQuery,
    sortField,
    sortDir,
  ])

  const stats = useMemo(
    () => computeFintrackStats(transactions),
    [transactions],
  )

  const catBreakdown = useMemo(
    () => categoryBreakdown(transactions),
    [transactions],
  )

  const balanceTrend = useMemo(
    () => balanceTrendFromMonthly(MONTHLY),
    [],
  )

  const momExpense = useMemo(
    () => monthOverMonthExpenses(transactions),
    [transactions],
  )

  const topFiveList = useMemo(
    () => topFiveExpenses(transactions),
    [transactions],
  )

  const categories = useMemo(
    () => allFintrackCategories(transactions),
    [transactions],
  )

  const filteredTransactions = useMemo(
    () =>
      filterFintrackTransactions(transactions, {
        search: searchQuery,
        filterCategory,
        filterType,
        sortField,
        sortDir,
      }),
    [transactions, searchQuery, filterCategory, filterType, sortField, sortDir],
  )

  const isAdmin = role === 'admin'

  const addTransaction = useCallback((payload) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: { ...payload, id },
    })
  }, [])

  const updateTransaction = useCallback((payload) => {
    dispatch({ type: 'UPDATE_TRANSACTION', payload })
  }, [])

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id })
  }, [])

  const toggleSort = useCallback((field) => {
    dispatch({ type: 'TOGGLE_SORT', payload: field })
  }, [])

  const value = useMemo(
    () => ({
      transactions,
      filteredTransactions,
      stats,
      catBreakdown,
      balanceTrend,
      momExpense,
      topFiveExpenses: topFiveList,
      categories,
      role,
      isAdmin,
      activeTab,
      filterCategory,
      filterType,
      searchQuery,
      sortField,
      sortDir,
      dispatch,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setRole: (r) => dispatch({ type: 'SET_ROLE', payload: r }),
      setActiveTab: (t) => dispatch({ type: 'SET_TAB', payload: t }),
      setFilterCategory: (c) =>
        dispatch({ type: 'SET_FILTER_CATEGORY', payload: c }),
      setFilterType: (t) => dispatch({ type: 'SET_FILTER_TYPE', payload: t }),
      setSearchQuery: (q) => dispatch({ type: 'SET_SEARCH', payload: q }),
      toggleSort,
      resetDemoData: () => dispatch({ type: 'RESET_DATA' }),
    }),
    [
      transactions,
      filteredTransactions,
      stats,
      catBreakdown,
      balanceTrend,
      momExpense,
      topFiveList,
      categories,
      role,
      isAdmin,
      activeTab,
      filterCategory,
      filterType,
      searchQuery,
      sortField,
      sortDir,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      toggleSort,
    ],
  )

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  )
}

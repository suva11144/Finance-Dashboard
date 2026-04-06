import { C } from './theme/fintrackColors'
import { FinanceProvider } from './context/FinanceProvider'
import { useFinance } from './context/useFinance'
import { FintrackHeader } from './components/fintrack/FintrackHeader'
import { DashboardTab } from './components/fintrack/DashboardTab'
import { TransactionsTab } from './components/fintrack/TransactionsTab'
import { InsightsTab } from './components/fintrack/InsightsTab'

function Shell() {
  const { activeTab, isAdmin, resetDemoData, transactions } = useFinance()

  return (
    <div
      className="fintrack-root fintrack-scr"
      style={{ background: C.bg, color: C.text }}
    >
      <FintrackHeader />
      <main style={{ maxWidth: 900, margin: '0 auto' }}>
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'transactions' && <TransactionsTab />}
        {activeTab === 'insights' && <InsightsTab />}
      </main>
      {isAdmin && transactions.length === 0 && (
        <p
          style={{
            textAlign: 'center',
            fontSize: 12,
            color: C.textSec,
            padding: '16px',
          }}
        >
          <button
            type="button"
            onClick={resetDemoData}
            style={{
              background: 'none',
              border: 'none',
              color: C.accent,
              fontWeight: 600,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Restore sample transactions
          </button>
        </p>
      )}
      {isAdmin && transactions.length > 0 && (
        <footer
          style={{
            borderTop: `1px solid ${C.border}`,
            padding: '16px',
            textAlign: 'center',
            fontSize: 11,
            color: C.textMut,
          }}
        >
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Replace all data with the original sample set? Your edits will be lost.',
                )
              ) {
                resetDemoData()
              }
            }}
            style={{
              background: 'none',
              border: 'none',
              color: C.textSec,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Reset to sample data
          </button>
        </footer>
      )}
    </div>
  )
}

export default function App() {
  return (
    <FinanceProvider>
      <Shell />
    </FinanceProvider>
  )
}

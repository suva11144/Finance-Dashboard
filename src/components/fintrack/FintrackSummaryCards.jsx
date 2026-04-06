import { createElement } from 'react'
import { Target, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { C } from '../../theme/fintrackColors'
import { useFinance } from '../../context/useFinance'
import { fmtInr } from '../../utils/inrFormat'

export function FintrackSummaryCards() {
  const { stats } = useFinance()

  const cards = [
    {
      label: 'Total Balance',
      value: stats.balance,
      color: C.accent,
      icon: Wallet,
      isMain: true,
      noFmt: false,
    },
    {
      label: 'Total Income',
      value: stats.income,
      color: C.green,
      icon: TrendingUp,
      isMain: false,
      noFmt: false,
    },
    {
      label: 'Total Expenses',
      value: stats.expenses,
      color: C.red,
      icon: TrendingDown,
      isMain: false,
      noFmt: false,
    },
    {
      label: 'Savings Rate',
      value: `${stats.rate}%`,
      color: C.purple,
      icon: Target,
      isMain: false,
      noFmt: true,
    },
  ]

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 10,
      }}
    >
      {cards.map(({ label, value, color, icon, isMain, noFmt }, i) => (
        <div
          key={label}
          className={`fintrack-ch fintrack-fu fintrack-fu${i + 1}`}
          style={{
            background: isMain
              ? 'linear-gradient(135deg, #161f35, #0f1624)'
              : C.card,
            border: `1px solid ${isMain ? `${C.accent}40` : C.border}`,
            borderRadius: 12,
            padding: '14px 16px',
            ...(isMain ? { boxShadow: `0 0 20px ${C.accent}12` } : {}),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <span
              style={{ fontSize: 11, color: C.textSec, fontWeight: 500 }}
            >
              {label}
            </span>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                background: `${color}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {createElement(icon, { size: 13, color })}
            </div>
          </div>
          <div
            className="fintrack-mono"
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: isMain ? C.accent : C.text,
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {noFmt ? value : fmtInr(value)}
          </div>
        </div>
      ))}
    </div>
  )
}

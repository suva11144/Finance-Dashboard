import { Eye } from 'lucide-react'
import { C, CAT_CLR } from '../../theme/fintrackColors'
import { useFinance } from '../../context/useFinance'
import { fmtDateIn, fmtInr } from '../../utils/inrFormat'
import { Card } from './Card'

function formatYm(ym) {
  const [y, m] = ym.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  })
}

export function InsightsTab() {
  const {
    catBreakdown,
    stats,
    momExpense,
    topFiveExpenses,
    isAdmin,
    transactions,
  } = useFinance()

  const topCat = catBreakdown[0]
  const totalExp = stats.expenses
  const { current: decExp, previous: novExp, pct: momChg, hasPrevious } =
    momExpense

  const insightCards = [
    {
      label: 'Top Spending Category',
      color: topCat ? CAT_CLR[topCat.name] || C.accent : C.accent,
      content: topCat ? (
        <>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: CAT_CLR[topCat.name] || C.text,
              marginBottom: 3,
            }}
          >
            {topCat.name}
          </div>
          <div
            className="fintrack-mono"
            style={{ fontSize: 20, fontWeight: 700, color: C.text }}
          >
            {fmtInr(topCat.value)}
          </div>
          <div style={{ fontSize: 11, color: C.textSec, marginTop: 4 }}>
            {totalExp > 0
              ? `${((topCat.value / totalExp) * 100).toFixed(0)}% of total expenses`
              : '—'}
          </div>
        </>
      ) : (
        <div style={{ color: C.textSec }}>No data</div>
      ),
    },
    {
      label: 'Month-over-Month (Expenses)',
      color: +momChg < 0 ? C.green : C.red,
      content: hasPrevious ? (
        <>
          <div
            className="fintrack-mono"
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: +momChg < 0 ? C.green : C.red,
              marginBottom: 3,
            }}
          >
            {+momChg > 0 ? '+' : ''}
            {momChg}%
          </div>
          <div style={{ fontSize: 11, color: C.textSec }}>
            vs {formatYm(momExpense.prevYm)} ({fmtInr(novExp)})
          </div>
          <div style={{ fontSize: 11, color: C.textSec, marginTop: 2 }}>
            {formatYm(momExpense.thisYm)}: {fmtInr(decExp)}
          </div>
        </>
      ) : (
        <div style={{ fontSize: 12, color: C.textSec }}>
          Not enough history in the previous calendar month to compare.
        </div>
      ),
    },
    {
      label: 'Savings Rate',
      color: C.purple,
      content: (
        <>
          <div
            className="fintrack-mono"
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: C.purple,
              marginBottom: 3,
            }}
          >
            {stats.rate}%
          </div>
          <div style={{ fontSize: 11, color: C.textSec }}>
            Net: {fmtInr(stats.balance)}
          </div>
          <div
            style={{
              height: 5,
              background: C.borderDim,
              borderRadius: 99,
              marginTop: 10,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${Math.min(+stats.rate, 100)}%`,
                background: C.purple,
                borderRadius: 99,
              }}
            />
          </div>
        </>
      ),
    },
    {
      label: 'Avg. Daily Expense',
      color: C.blue,
      content: (
        <>
          <div
            className="fintrack-mono"
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: C.text,
              marginBottom: 3,
            }}
          >
            {fmtInr(Math.round(totalExp / 90))}
          </div>
          <div style={{ fontSize: 11, color: C.textSec }}>over 90 days</div>
          <div style={{ fontSize: 11, color: C.textSec, marginTop: 2 }}>
            {transactions.filter((t) => t.type === 'expense').length} expense txns
          </div>
        </>
      ),
    },
  ]

  return (
    <div
      style={{
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 10,
        }}
      >
        {insightCards.map(({ label, color, content }, i) => (
          <div
            key={label}
            className={`fintrack-ch fintrack-fu fintrack-fu${i + 1}`}
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderLeft: `3px solid ${color}`,
              borderRadius: 12,
              padding: '14px 16px',
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 10,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              {label}
            </div>
            {content}
          </div>
        ))}
      </div>

      <Card className="fintrack-fu fintrack-fu3">
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.text,
            marginBottom: 14,
          }}
        >
          Expenses by Category
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {catBreakdown.map(({ name, value }) => {
            const pct = (value / (catBreakdown[0]?.value || 1)) * 100
            return (
              <div
                key={name}
                style={{ display: 'flex', alignItems: 'center', gap: 10 }}
              >
                <div
                  style={{
                    width: 100,
                    fontSize: 11,
                    color: C.textSec,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    flexShrink: 0,
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 7,
                    background: C.borderDim,
                    borderRadius: 99,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: CAT_CLR[name] || '#64748b',
                      borderRadius: 99,
                      transition: 'width .5s ease',
                    }}
                  />
                </div>
                <div
                  className="fintrack-mono"
                  style={{
                    fontSize: 11,
                    color: C.text,
                    fontWeight: 600,
                    width: 70,
                    textAlign: 'right',
                    flexShrink: 0,
                  }}
                >
                  {fmtInr(value)}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="fintrack-fu fintrack-fu4">
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.text,
            marginBottom: 14,
          }}
        >
          Top 5 Largest Expenses
        </div>
        {topFiveExpenses.map((t, i) => (
          <div
            key={t.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 0',
              borderBottom: i < 4 ? `1px solid ${C.borderDim}` : 'none',
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                background: `${C.red}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 800,
                color: C.red,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12,
                  color: C.text,
                  fontWeight: 500,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.description}
              </div>
              <div style={{ fontSize: 10, color: C.textSec, marginTop: 1 }}>
                {t.category} · {fmtDateIn(t.date)}
              </div>
            </div>
            <div
              className="fintrack-mono"
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: C.red,
                flexShrink: 0,
              }}
            >
              {fmtInr(t.amount)}
            </div>
          </div>
        ))}
      </Card>

      {!isAdmin && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 14px',
            background: `${C.accent}12`,
            border: `1px solid ${C.accent}33`,
            borderRadius: 10,
            fontSize: 12,
            color: C.accent,
          }}
        >
          <Eye size={14} />
          <span>
            You&apos;re in <strong>Viewer mode</strong> — data is read-only.
            Switch to Admin to manage transactions.
          </span>
        </div>
      )}
    </div>
  )
}

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { C, CAT_CLR } from '../../theme/fintrackColors'
import { MONTHLY } from '../../data/fintrackSeed'
import { useFinance } from '../../context/useFinance'
import { Card } from './Card'
import { ChartTooltip } from './ChartTooltip'
import { FintrackSummaryCards } from './FintrackSummaryCards'

export function DashboardTab() {
  const { catBreakdown, balanceTrend } = useFinance()

  const pieData = catBreakdown.slice(0, 7)

  return (
    <div
      style={{
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <FintrackSummaryCards />

      <Card className="fintrack-fu fintrack-fu3">
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.text,
            marginBottom: 14,
            letterSpacing: '-.01em',
          }}
        >
          Balance Trend · 6 Months
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={balanceTrend} margin={{ top: 4, right: 2, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="gBal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.accent} stopOpacity={0.18} />
                <stop offset="95%" stopColor={C.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={C.borderDim}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: C.textMut }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: C.textMut }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
              width={46}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              name="Balance"
              stroke={C.accent}
              strokeWidth={2}
              fill="url(#gBal)"
              dot={{ fill: C.accent, r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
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
          Income vs Expenses
        </div>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart
            data={MONTHLY}
            margin={{ top: 4, right: 2, bottom: 0, left: 0 }}
            barSize={14}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={C.borderDim}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: C.textMut }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: C.textMut }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
              width={46}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey="income"
              name="Income"
              fill={C.green}
              radius={[4, 4, 0, 0]}
              fillOpacity={0.85}
            />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill={C.red}
              radius={[4, 4, 0, 0]}
              fillOpacity={0.85}
            />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
          {[
            ['Income', C.green],
            ['Expenses', C.red],
          ].map(([l, c]) => (
            <div
              key={l}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11,
                color: C.textSec,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: c,
                  display: 'inline-block',
                }}
              />
              {l}
            </div>
          ))}
        </div>
      </Card>

      <Card className="fintrack-fu fintrack-fu5">
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: C.text,
            marginBottom: 14,
          }}
        >
          Spending Breakdown
        </div>
        <div
          style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}
        >
          <div style={{ flexShrink: 0 }}>
            <ResponsiveContainer width={130} height={130}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={36}
                  outerRadius={58}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((e) => (
                    <Cell
                      key={e.name}
                      fill={CAT_CLR[e.name] || '#64748b'}
                    />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
              minWidth: 160,
            }}
          >
            {catBreakdown.slice(0, 6).map(({ name, value }) => (
              <div
                key={name}
                style={{ display: 'flex', alignItems: 'center', gap: 7 }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: CAT_CLR[name] || '#64748b',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: C.textSec,
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {name}
                </span>
                <span
                  className="fintrack-mono"
                  style={{
                    fontSize: 11,
                    color: C.text,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  ₹{(value / 1000).toFixed(0)}K
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}

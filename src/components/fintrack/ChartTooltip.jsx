import { C } from '../../theme/fintrackColors'
import { fmtInr } from '../../utils/inrFormat'

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 8,
        padding: '10px 14px',
      }}
    >
      <div style={{ color: C.textSec, fontSize: 11, marginBottom: 6 }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            marginBottom: 2,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: p.color,
              display: 'inline-block',
            }}
          />
          <span style={{ color: C.textSec }}>{p.name}:</span>
          <span
            className="fintrack-mono"
            style={{ color: C.text, fontWeight: 600 }}
          >
            {typeof p.value === 'number' && p.value > 999
              ? fmtInr(p.value)
              : p.value}
          </span>
        </div>
      ))}
    </div>
  )
}

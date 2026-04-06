import { C } from '../../theme/fintrackColors'

export function Card({ children, style = {}, className = '' }) {
  return (
    <div
      className={`fintrack-ch ${className}`}
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        padding: 18,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

import { createElement } from 'react'
import {
  Activity,
  Eye,
  LayoutDashboard,
  Lightbulb,
  Shield,
  Wallet,
} from 'lucide-react'
import { C } from '../../theme/fintrackColors'
import { useFinance } from '../../context/useFinance'

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: Activity },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

export function FintrackHeader() {
  const { activeTab, setActiveTab, role, setRole } = useFinance()

  return (
    <div
      style={{
        background: C.surface,
        borderBottom: `1px solid ${C.border}`,
        padding: '0 16px',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          height: 52,
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginRight: 4,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 7,
              background: C.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Wallet size={14} color="#000" />
          </div>
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: C.text,
              letterSpacing: '-0.03em',
            }}
          >
            FinTrack
          </span>
        </div>

        <div style={{ display: 'flex', gap: 2, flex: 1, minWidth: 200 }}>
          {TABS.map(({ id, label, icon }) => {
            const active = activeTab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 11px',
                  border: 'none',
                  borderRadius: 7,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  background: active ? `${C.accent}18` : 'transparent',
                  color: active ? C.accent : C.textSec,
                  transition: 'all .15s',
                }}
              >
                {createElement(icon, { size: 13 })}
                {label}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              display: 'flex',
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: 3,
              gap: 3,
            }}
          >
            {['admin', 'viewer'].map((r) => (
              <button
                key={r}
                type="button"
                className="fintrack-rb"
                onClick={() => setRole(r)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '5px 10px',
                  border: 'none',
                  borderRadius: 5,
                  cursor: 'pointer',
                  fontSize: 11,
                  fontWeight: 700,
                  background: role === r ? C.accent : 'transparent',
                  color: role === r ? '#000' : C.textSec,
                }}
              >
                {r === 'admin' ? <Shield size={10} /> : <Eye size={10} />}
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

import { Check, X } from 'lucide-react'
import { C } from '../../theme/fintrackColors'
import { EXP_CATS, INC_CATS } from '../../data/fintrackSeed'

const fieldStyle = {
  width: '100%',
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 8,
  padding: '9px 12px',
  color: C.text,
  fontSize: 13,
  outline: 'none',
  fontFamily: 'Sora, sans-serif',
}

export function TransactionModal({ open, mode, form, setForm, onClose, onSave }) {
  if (!open) return null
  const isNew = mode === 'new'
  const cats = form.type === 'income' ? INC_CATS : EXP_CATS

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,.8)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        backdropFilter: 'blur(6px)',
      }}
    >
      <div
        style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          width: '100%',
          maxWidth: 420,
          padding: 22,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>
            {isNew ? 'New Transaction' : 'Edit Transaction'}
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: C.textSec,
            }}
          >
            <X size={17} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div>
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              Type
            </div>
            <div
              style={{
                display: 'flex',
                background: C.surface,
                borderRadius: 8,
                padding: 3,
                gap: 3,
              }}
            >
              {['income', 'expense'].map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      type: tp,
                      category:
                        tp === 'income' ? 'Salary' : 'Food & Dining',
                    }))
                  }
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 6,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 700,
                    background:
                      form.type === tp
                        ? tp === 'income'
                          ? C.green
                          : C.red
                        : 'transparent',
                    color:
                      form.type === tp
                        ? tp === 'income'
                          ? '#000'
                          : '#fff'
                        : C.textSec,
                    transition: 'all .15s',
                  }}
                >
                  {tp === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              Description
            </div>
            <input
              value={form.description || ''}
              placeholder="e.g. Monthly Salary"
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              style={fieldStyle}
            />
          </div>

          <div>
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              Amount (₹)
            </div>
            <input
              type="number"
              value={form.amount || ''}
              placeholder="0"
              min="0"
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              style={{
                ...fieldStyle,
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            />
          </div>

          <div>
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              Date
            </div>
            <input
              type="date"
              value={form.date || ''}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              style={fieldStyle}
            />
          </div>

          <div>
            <div
              style={{
                fontSize: 10,
                color: C.textMut,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '.06em',
                fontWeight: 600,
              }}
            >
              Category
            </div>
            <select
              value={cats.includes(form.category) ? form.category : cats[0]}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              style={{ ...fieldStyle, cursor: 'pointer' }}
            >
              {cats.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: 11,
                background: 'transparent',
                border: `1px solid ${C.border}`,
                borderRadius: 8,
                color: C.textSec,
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSave}
              className="fintrack-btn"
              style={{
                flex: 1,
                padding: 11,
                background: C.accent,
                border: 'none',
                borderRadius: 8,
                color: '#000',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Check size={14} />
              {isNew ? 'Add Transaction' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

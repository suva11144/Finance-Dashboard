import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Download,
  Edit2,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { C, CAT_CLR } from '../../theme/fintrackColors'
import { EXP_CATS, INC_CATS } from '../../data/fintrackSeed'
import { useFinance } from '../../context/useFinance'
import { fmtDateIn, fmtInr } from '../../utils/inrFormat'
import { exportFintrackCsv } from '../../utils/exportFintrackCsv'
import { Card } from './Card'
import { TransactionModal } from './TransactionModal'
import { DeleteConfirmModal } from './DeleteConfirmModal'

const emptyForm = () => ({
  date: new Date().toISOString().slice(0, 10),
  description: '',
  category: 'Salary',
  type: 'income',
  amount: '',
})

export function TransactionsTab() {
  const {
    filteredTransactions,
    transactions,
    isAdmin,
    searchQuery,
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    sortField,
    sortDir,
    toggleSort,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useFinance()

  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('new')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [delId, setDelId] = useState(null)

  const openAdd = () => {
    setForm(emptyForm())
    setEditingId(null)
    setModalMode('new')
    setModalOpen(true)
  }

  const openEdit = (t) => {
    setForm({
      ...t,
      amount: String(t.amount),
    })
    setEditingId(t.id)
    setModalMode('edit')
    setModalOpen(true)
  }

  const closeModal = () => setModalOpen(false)

  const saveTxn = () => {
    if (!form.description || !form.amount || !form.date) return
    const payload = {
      date: form.date,
      description: form.description.trim(),
      category: form.category,
      type: form.type,
      amount: Number(form.amount),
    }
    if (modalMode === 'new') {
      addTransaction(payload)
    } else if (editingId != null) {
      updateTransaction({ ...payload, id: editingId })
    }
    setModalOpen(false)
  }

  const SortArrow = ({ k }) =>
    sortField === k ? (
      sortDir === 'asc' ? (
        <ChevronUp size={11} />
      ) : (
        <ChevronDown size={11} />
      )
    ) : null

  const filterCats = [...INC_CATS, ...EXP_CATS]

  return (
    <div
      style={{
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        className="fintrack-fu"
        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
      >
        <div style={{ position: 'relative' }}>
          <Search
            size={13}
            style={{
              position: 'absolute',
              left: 11,
              top: '50%',
              transform: 'translateY(-50%)',
              color: C.textMut,
            }}
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by description or category…"
            style={{
              width: '100%',
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: '9px 12px 9px 34px',
              color: C.text,
              fontSize: 12,
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{
              flex: '1 1 140px',
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              padding: '8px 10px',
              color: C.text,
              fontSize: 12,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            <option value="all">All Categories</option>
            {filterCats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <div
            style={{
              display: 'flex',
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            {['all', 'income', 'expense'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilterType(t)}
                style={{
                  padding: '8px 12px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 11,
                  fontWeight: 700,
                  background: filterType === t ? C.accent : 'transparent',
                  color: filterType === t ? '#000' : C.textSec,
                  transition: 'all .15s',
                }}
              >
                {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div
            style={{ display: 'flex', gap: 6, marginLeft: 'auto', flexWrap: 'wrap' }}
          >
            <button
              type="button"
              onClick={() => exportFintrackCsv(filteredTransactions)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: '8px 12px',
                background: 'transparent',
                border: `1px solid ${C.border}`,
                borderRadius: 8,
                color: C.textSec,
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              <Download size={12} /> CSV
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={openAdd}
                className="fintrack-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '8px 12px',
                  background: C.accent,
                  border: 'none',
                  borderRadius: 8,
                  color: '#000',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Plus size={13} /> Add
              </button>
            )}
          </div>
        </div>
      </div>

      <Card style={{ padding: 0, overflow: 'hidden' }} className="fintrack-fu">
        {filteredTransactions.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <Search
              size={28}
              style={{
                color: C.textMut,
                margin: '0 auto 10px',
                display: 'block',
              }}
            />
            <div
              style={{ fontSize: 13, fontWeight: 600, color: C.textSec }}
            >
              No transactions found
            </div>
            <div style={{ fontSize: 11, color: C.textMut, marginTop: 4 }}>
              Try adjusting your filters
            </div>
          </div>
        ) : (
          <div className="fintrack-scr" style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: 520,
              }}
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                  {[
                    ['date', 'Date'],
                    ['description', 'Description'],
                    ['category', 'Category'],
                    ['type', 'Type'],
                    ['amount', 'Amount'],
                  ].map(([k, l]) => (
                    <th
                      key={k}
                      role="columnheader"
                      onClick={() => toggleSort(k)}
                      style={{
                        padding: '10px 14px',
                        textAlign: 'left',
                        fontSize: 10,
                        fontWeight: 700,
                        color: sortField === k ? C.accent : C.textMut,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        textTransform: 'uppercase',
                        letterSpacing: '.06em',
                        background: C.surface,
                        userSelect: 'none',
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 3,
                        }}
                      >
                        {l} <SortArrow k={k} />
                      </span>
                    </th>
                  ))}
                  {isAdmin && (
                    <th
                      style={{
                        background: C.surface,
                        padding: '10px 14px',
                        width: 70,
                      }}
                    />
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((t, i) => (
                  <tr
                    key={t.id}
                    className="fintrack-tr"
                    style={{
                      borderBottom:
                        i < filteredTransactions.length - 1
                          ? `1px solid ${C.borderDim}`
                          : 'none',
                    }}
                  >
                    <td
                      className="fintrack-mono"
                      style={{
                        padding: '11px 14px',
                        fontSize: 11,
                        color: C.textSec,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {fmtDateIn(t.date)}
                    </td>
                    <td
                      style={{
                        padding: '11px 14px',
                        fontSize: 12,
                        color: C.text,
                        maxWidth: 180,
                      }}
                    >
                      <span
                        style={{
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.description}
                      </span>
                    </td>
                    <td style={{ padding: '11px 14px' }}>
                      <span
                        style={{
                          fontSize: 10,
                          padding: '2px 7px',
                          borderRadius: 99,
                          fontWeight: 700,
                          background: `${CAT_CLR[t.category] || '#64748b'}22`,
                          color: CAT_CLR[t.category] || '#64748b',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td style={{ padding: '11px 14px' }}>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          color: t.type === 'income' ? C.green : C.red,
                        }}
                      >
                        {t.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td
                      className="fintrack-mono"
                      style={{
                        padding: '11px 14px',
                        fontSize: 12,
                        fontWeight: 700,
                        color: t.type === 'income' ? C.green : C.red,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {t.type === 'income' ? '+' : '−'}
                      {fmtInr(t.amount)}
                    </td>
                    {isAdmin && (
                      <td style={{ padding: '11px 14px' }}>
                        <div
                          style={{
                            display: 'flex',
                            gap: 5,
                            justifyContent: 'flex-end',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => openEdit(t)}
                            style={{
                              background: 'transparent',
                              border: `1px solid ${C.border}`,
                              borderRadius: 5,
                              padding: '3px 7px',
                              cursor: 'pointer',
                              color: C.textSec,
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            <Edit2 size={11} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDelId(t.id)}
                            style={{
                              background: 'transparent',
                              border: `1px solid ${C.red}33`,
                              borderRadius: 5,
                              padding: '3px 7px',
                              cursor: 'pointer',
                              color: C.red,
                              display: 'flex',
                              alignItems: 'center',
                            }}
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div
        style={{
          fontSize: 11,
          color: C.textMut,
          textAlign: 'right',
        }}
      >
        {filteredTransactions.length} of {transactions.length} transactions
        {!isAdmin && (
          <span
            style={{ color: C.accent, marginLeft: 8, fontWeight: 600 }}
          >
            · Viewer mode (read-only)
          </span>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        mode={modalMode}
        form={form}
        setForm={setForm}
        onClose={closeModal}
        onSave={saveTxn}
      />

      <DeleteConfirmModal
        open={delId != null}
        onCancel={() => setDelId(null)}
        onConfirm={() => {
          if (delId != null) deleteTransaction(delId)
          setDelId(null)
        }}
      />
    </div>
  )
}

import { useState } from 'react'
import { CATEGORY_COLORS } from '../categories.js'

function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

const FILTERS = ['all', 'income', 'expense']

export default function History({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all')

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date))
  const filtered = filter === 'all' ? sorted : sorted.filter((t) => t.type === filter)

  return (
    <section className="history">
      <div className="history__header">
        <h2>History</h2>
        <div className="history__filters" role="tablist" aria-label="Filter history">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`history__filter ${filter === f ? 'history__filter--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f === 'income' ? 'Income' : 'Expense'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="history__empty">Nothing here yet.</p>
      ) : (
        <ul className="history__list">
          {filtered.map((t) => (
            <li key={t.id} className="history__row">
              <span
                className="history__swatch"
                style={{ background: CATEGORY_COLORS[t.category] || '#6B6D76' }}
              />
              <div className="history__details">
                <span className="history__category">{t.category}</span>
                {t.note && <span className="history__note">{t.note}</span>}
              </div>
              <span className="history__date">{formatDate(t.date)}</span>
              <span className={`history__amount history__amount--${t.type}`}>
                {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
              </span>
              <button
                type="button"
                className="history__delete"
                aria-label={`Delete ${t.category} entry of ${formatCurrency(t.amount)}`}
                onClick={() => onDelete(t.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

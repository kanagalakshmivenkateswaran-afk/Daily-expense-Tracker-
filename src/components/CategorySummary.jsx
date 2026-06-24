import { CATEGORY_COLORS } from '../categories.js'

function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export default function CategorySummary({ transactions }) {
  const expenseTx = transactions.filter((t) => t.type === 'expense')
  const totalExpense = expenseTx.reduce((sum, t) => sum + t.amount, 0)

  const byCategory = {}
  expenseTx.forEach((t) => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount
  })

  const rows = Object.entries(byCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      pct: totalExpense > 0 ? (amount / totalExpense) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)

  return (
    <section className="summary">
      <div className="summary__header">
        <h2>Category breakdown</h2>
        <span className="summary__subtitle">Where your money went</span>
      </div>

      {rows.length === 0 ? (
        <p className="summary__empty">No expenses logged yet. Add one to see the breakdown here.</p>
      ) : (
        <ul className="summary__list">
          {rows.map((row) => (
            <li key={row.category} className="summary__row">
              <div className="summary__row-top">
                <span className="summary__row-label">
                  <span
                    className="summary__swatch"
                    style={{ background: CATEGORY_COLORS[row.category] || '#6B6D76' }}
                  />
                  {row.category}
                </span>
                <span className="summary__row-amount">{formatCurrency(row.amount)}</span>
              </div>
              <div className="summary__bar-track">
                <div
                  className="summary__bar-fill"
                  style={{
                    width: `${row.pct}%`,
                    background: CATEGORY_COLORS[row.category] || '#6B6D76',
                  }}
                />
              </div>
              <span className="summary__row-pct">{row.pct.toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

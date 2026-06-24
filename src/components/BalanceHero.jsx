function formatCurrency(amount) {
  const sign = amount < 0 ? '-' : ''
  const abs = Math.abs(amount)
  return `${sign}₹${abs.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export default function BalanceHero({ balance, totalIncome, totalExpense }) {
  return (
    <section className="balance-hero">
      <div className="balance-hero__main">
        <span className="balance-hero__label">Current balance</span>
        <h1 className="balance-hero__amount">{formatCurrency(balance)}</h1>
        <div className="balance-hero__rule" />
      </div>
      <div className="balance-hero__split">
        <div className="balance-hero__stat">
          <span className="balance-hero__stat-label">
            <span className="dot dot--income" /> Income
          </span>
          <span className="balance-hero__stat-value balance-hero__stat-value--income">
            {formatCurrency(totalIncome)}
          </span>
        </div>
        <div className="balance-hero__stat">
          <span className="balance-hero__stat-label">
            <span className="dot dot--expense" /> Expense
          </span>
          <span className="balance-hero__stat-value balance-hero__stat-value--expense">
            {formatCurrency(totalExpense)}
          </span>
        </div>
      </div>
    </section>
  )
}

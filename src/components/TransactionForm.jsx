import { useState } from 'react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../categories.js'

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0])
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  function handleTypeChange(nextType) {
    setType(nextType)
    setCategory(nextType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0])
  }

  function handleSubmit(e) {
    e.preventDefault()
    const numericAmount = parseFloat(amount)

    if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }

    onAdd({
      id: crypto.randomUUID(),
      type,
      amount: numericAmount,
      category,
      note: note.trim(),
      date: new Date().toISOString(),
    })

    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="entry-form__toggle" role="tablist" aria-label="Transaction type">
        <button
          type="button"
          role="tab"
          aria-selected={type === 'expense'}
          className={`entry-form__tab ${type === 'expense' ? 'entry-form__tab--active-expense' : ''}`}
          onClick={() => handleTypeChange('expense')}
        >
          Expense
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={type === 'income'}
          className={`entry-form__tab ${type === 'income' ? 'entry-form__tab--active-income' : ''}`}
          onClick={() => handleTypeChange('income')}
        >
          Income
        </button>
      </div>

      <div className="entry-form__row">
        <label className="entry-form__field entry-form__field--amount">
          <span className="entry-form__field-label">Amount</span>
          <div className="entry-form__amount-wrap">
            <span className="entry-form__rupee">₹</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </label>

        <label className="entry-form__field">
          <span className="entry-form__field-label">Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="entry-form__field">
        <span className="entry-form__field-label">Note (optional)</span>
        <input
          type="text"
          placeholder="e.g. Lunch with team"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={80}
        />
      </label>

      {error && <p className="entry-form__error">{error}</p>}

      <button type="submit" className={`entry-form__submit entry-form__submit--${type}`}>
        Add {type === 'expense' ? 'expense' : 'income'}
      </button>
    </form>
  )
}

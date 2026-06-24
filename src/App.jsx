import { useEffect, useState } from 'react'
import BalanceHero from './components/BalanceHero.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import CategorySummary from './components/CategorySummary.jsx'
import History from './components/History.jsx'
import './App.css'

const STORAGE_KEY = 'expense-dashboard-transactions'

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [transactions, setTransactions] = useState(loadInitial)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  function handleAdd(entry) {
    setTransactions((prev) => [entry, ...prev])
  }

  function handleDelete(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  return (
    <div className="app">
      <header className="app__masthead">
        <span className="app__masthead-mark">§</span>
        <div>
          <p className="app__masthead-title">Ledger</p>
          <p className="app__masthead-subtitle">Daily Expense Analytics</p>
        </div>
      </header>

      <main className="app__layout">
        <div className="app__col app__col--left">
          <BalanceHero
            balance={balance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
          />
          <TransactionForm onAdd={handleAdd} />
          <CategorySummary transactions={transactions} />
        </div>

        <div className="app__col app__col--right">
          <History transactions={transactions} onDelete={handleDelete} />
        </div>
      </main>

      <footer className="app__footer">
        Stored locally on this device · no account, no server
      </footer>
    </div>
  )
}

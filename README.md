# Ledger — Daily Expense Analytics Dashboard

A simple, elegant personal finance tracker built with React + Vite.
No backend, no database — everything is stored locally in your browser (`localStorage`).

## Features

- Add income or expense entries with category, amount, and an optional note
- Automatic running balance (income − expense)
- Category-wise breakdown with proportional bars and percentages
- Full transaction history with filtering (All / Income / Expense) and delete
- Data persists across page refreshes via `localStorage` — no server required

## Tech stack

- React 18
- Vite
- Plain CSS (no framework)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    BalanceHero.jsx       balance + income/expense summary
    TransactionForm.jsx   add income/expense form
    CategorySummary.jsx   category-wise breakdown bars
    History.jsx           transaction history list with filters
  categories.js            category lists + colors
  App.jsx                  app shell, state, localStorage sync
  App.css                  styling
  index.css                global tokens/reset
  main.jsx                 React entry point
```

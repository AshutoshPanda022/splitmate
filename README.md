# SplitMate

Split shared expenses with roommates, hostel friends or a trip group. Add the people, add each expense (who paid and who it was for), and SplitMate shows each person's balance and the fewest payments needed to settle up.

**Live demo:** https://ashutoshpanda022.github.io/splitmate/

## Features

- Add and remove people in the group
- Add an expense: what it was for, the amount, who paid, and who shares it (tick boxes)
- Balances: who gets money back and who owes
- "Settle up" list: who should pay whom, and how much
- Form checks (empty name, duplicate name, amount above 0, at least one person ticked)
- Data is saved in the browser (localStorage), so a refresh keeps it
- Works on phones

## Tech

React (useState, useEffect), JavaScript, CSS, Vite, Vitest, GitHub Actions, GitHub Pages

## How it works

```
src/
  App.jsx                 holds the two pieces of state: people and expenses
  settle.js               all the money maths (no React), with tests in settle.test.js
  components/
    PeopleSection.jsx     add / remove friends
    ExpenseForm.jsx       the add-expense form
    ExpenseList.jsx       list of expenses with delete
    Summary.jsx           total, balances and settle-up payments
```

1. **State:** `App.jsx` keeps `people` (a list of names) and `expenses` (a list of objects like `{ description, amount, paidBy, splitAmong }`). Components get data and functions through props.
2. **Saving:** a `useEffect` writes both lists to `localStorage` whenever they change. On start, `useState` reads them back.
3. **Balances (`calculateBalances`):** for each expense, the payer gets `+amount`, and everyone in the split gets `-amount / number of people`. A positive balance means others owe you.
4. **Settle up (`settleUp`):** sort people who owe and people who are owed, then let the biggest debtor pay the biggest creditor as much as possible, and repeat. This gives a short list of payments.

## Run it

```bash
npm install
npm run dev    # http://localhost:5173
npm test       # tests for the money logic
npm run build
```

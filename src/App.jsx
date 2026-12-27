import { useEffect, useState } from 'react';
import { calculateBalances, settleUp } from './settle';
import PeopleSection from './components/PeopleSection';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';

// Read saved data once when the app starts.
function load(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

export default function App() {
  // The whole app has just two pieces of state.
  const [people, setPeople] = useState(() => load('splitmate-people', ['Ravi', 'Asha', 'Neel']));
  const [expenses, setExpenses] = useState(() => load('splitmate-expenses', []));

  // Save to the browser whenever the data changes, so a refresh keeps it.
  useEffect(() => localStorage.setItem('splitmate-people', JSON.stringify(people)), [people]);
  useEffect(() => localStorage.setItem('splitmate-expenses', JSON.stringify(expenses)), [expenses]);

  function addPerson(name) {
    setPeople([...people, name]);
  }

  function removePerson(name) {
    setPeople(people.filter((p) => p !== name));
  }

  function addExpense(expense) {
    setExpenses([{ ...expense, id: Date.now() }, ...expenses]);
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }

  function resetAll() {
    if (window.confirm('Clear all expenses?')) setExpenses([]);
  }

  // Worked out fresh on every render from the two state values above.
  const balances = calculateBalances(people, expenses);
  const payments = settleUp(balances);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  // Someone who appears in an expense can't be removed, or the maths would break.
  const peopleInUse = new Set(expenses.flatMap((e) => [e.paidBy, ...e.splitAmong]));

  return (
    <div className="app">
      <header>
        <h1>SplitMate</h1>
        <p>Split rent, groceries and trips with roommates. See who owes whom.</p>
      </header>

      <div className="layout">
        <div className="column">
          <PeopleSection people={people} peopleInUse={peopleInUse} onAdd={addPerson} onRemove={removePerson} />
          {/* key: the form starts fresh (everyone ticked) when the group changes */}
          <ExpenseForm key={people.join(",")} people={people} onAdd={addExpense} />
        </div>
        <div className="column">
          <Summary total={total} balances={balances} payments={payments} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} onReset={resetAll} />
        </div>
      </div>
    </div>
  );
}

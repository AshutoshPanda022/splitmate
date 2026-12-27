import { useState } from 'react';

export default function ExpenseForm({ people, onAdd }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState(people[0] ?? '');
  const [splitAmong, setSplitAmong] = useState(people);
  const [error, setError] = useState('');

  // Tick or untick one person in the split.
  function toggle(person) {
    setSplitAmong(splitAmong.includes(person) ? splitAmong.filter((p) => p !== person) : [...splitAmong, person]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const value = Number(amount);
    // Only keep people who are still in the group.
    const split = splitAmong.filter((p) => people.includes(p));
    const payer = people.includes(paidBy) ? paidBy : people[0];

    if (!description.trim()) return setError('What was it for?');
    if (!value || value <= 0) return setError('Enter an amount above 0');
    if (split.length === 0) return setError('Pick at least one person to split with');

    onAdd({ description: description.trim(), amount: value, paidBy: payer, splitAmong: split, date: new Date().toISOString().slice(0, 10) });
    setDescription('');
    setAmount('');
    setSplitAmong(people);
    setError('');
  }

  if (people.length < 2) {
    return <section className="card"><h2>Add expense</h2><p className="muted">Add at least two people first.</p></section>;
  }

  return (
    <section className="card">
      <h2>Add expense</h2>
      <form onSubmit={handleSubmit} className="stack">
        <label>
          What for
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Groceries, rent, cab..." />
        </label>
        <label>
          Amount (₹)
          <input type="number" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>
          Paid by
          <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
            {people.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Split equally between</legend>
          {people.map((p) => (
            <label key={p} className="check">
              <input type="checkbox" checked={splitAmong.includes(p)} onChange={() => toggle(p)} />
              {p}
            </label>
          ))}
        </fieldset>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="primary">Add expense</button>
      </form>
    </section>
  );
}

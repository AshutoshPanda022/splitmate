import { formatRupees } from '../settle';

export default function ExpenseList({ expenses, onDelete, onReset }) {
  return (
    <section className="card">
      <div className="row between">
        <h2>Expenses</h2>
        {expenses.length > 0 && <button className="link" onClick={onReset}>Clear all</button>}
      </div>
      {expenses.length === 0 ? (
        <p className="muted">No expenses yet. Add one on the left.</p>
      ) : (
        <ul className="list">
          {expenses.map((e) => (
            <li key={e.id}>
              <div>
                <strong>{e.description}</strong>
                <span className="muted"> · {e.paidBy} paid · split {e.splitAmong.length} ways</span>
              </div>
              <div className="row">
                <span>{formatRupees(e.amount)}</span>
                <button className="link danger" onClick={() => onDelete(e.id)} aria-label={`Delete ${e.description}`}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import { formatRupees } from '../settle';

export default function Summary({ total, balances, payments }) {
  return (
    <section className="card">
      <h2>Summary</h2>
      <p className="total">Total spent: <strong>{formatRupees(total)}</strong></p>

      <h3>Balances</h3>
      <ul className="list">
        {Object.entries(balances).map(([person, amount]) => (
          <li key={person}>
            <span>{person}</span>
            <span className={amount > 0 ? 'plus' : amount < 0 ? 'minus' : 'muted'}>
              {amount > 0 ? `gets back ${formatRupees(amount)}` : amount < 0 ? `owes ${formatRupees(-amount)}` : 'settled'}
            </span>
          </li>
        ))}
      </ul>

      <h3>Settle up</h3>
      {payments.length === 0 ? (
        <p className="muted">Everyone is even.</p>
      ) : (
        <ul className="list">
          {payments.map((p) => (
            <li key={p.from + p.to}>
              <span>{p.from} → {p.to}</span>
              <strong>{formatRupees(p.amount)}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

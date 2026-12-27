import { useState } from 'react';

export default function PeopleSection({ people, peopleInUse, onAdd, onRemove }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const clean = name.trim();
    if (!clean) return setError('Enter a name');
    if (people.some((p) => p.toLowerCase() === clean.toLowerCase())) return setError('That name is already added');
    onAdd(clean);
    setName('');
    setError('');
  }

  return (
    <section className="card">
      <h2>Group</h2>
      <ul className="chips">
        {people.map((p) => (
          <li key={p} className="chip">
            {p}
            {!peopleInUse.has(p) && (
              <button onClick={() => onRemove(p)} aria-label={`Remove ${p}`}>×</button>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="row">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add a friend" aria-label="Friend's name" />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  );
}

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0);
  const pct = Math.min(Math.max((count / 20) * 100, 0), 100);

  return (
    <div className="card">
      <div className="card-label">01 · Counter</div>
      <div>
        <div className="count-display">{count}</div>
        <div style={{ marginTop: 12 }} className="count-track">
          <div className="count-fill" style={{ width: `${pct}%` }} />
        </div>
        <div style={{ fontSize: ".72rem", color: "var(--txt3)", marginTop: 6 }}>
          Progress to 20
        </div>
      </div>
      <div className="btn-group">
        <button className="btn btn-ghost" onClick={() => setCount(c => c - 1)}>− Dec</button>
        <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>+ Inc</button>
        <button className="btn btn-danger" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}
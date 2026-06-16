import { useState } from 'react'

let uid = 3;

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn useState hook", done: true },
    { id: 2, text: "Build 5 React components", done: false },
  ]);
  const [input, setInput] = useState("");

  const add = () => {
    const t = input.trim();
    if (!t) return;
    setTodos(s => [...s, { id: ++uid, text: t, done: false }]);
    setInput("");
  };
  const toggle = id => setTodos(s => s.map(i => i.id === id ? { ...i, done: !i.done } : i));
  const remove = id => setTodos(s => s.filter(i => i.id !== id));

  const done = todos.filter(t => t.done).length;

  return (
    <div className="card">
      <div className="card-label">04 · Todo List</div>
      <div className="todo-input-row">
        <input
          className="field"
          placeholder="Add a new task…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
        />
        <button className="btn btn-primary" onClick={add}>Add</button>
      </div>
      <div className="todo-list">
        {todos.length === 0 && (
          <div style={{ textAlign: "center", padding: "16px 0", fontSize: ".85rem", color: "var(--txt3)" }}>
            No tasks yet — add one above
          </div>
        )}
        {todos.map(t => (
          <div key={t.id} className={`todo-item ${t.done ? "done" : ""}`}>
            <div className={`checkbox ${t.done ? "checked" : ""}`} onClick={() => toggle(t.id)}>
              {t.done && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <span className="todo-text">{t.text}</span>
            <button className="todo-del" onClick={() => remove(t.id)} title="Remove">×</button>
          </div>
        ))}
      </div>
      <div className="todo-meta">
        <span>{done}/{todos.length} completed</span>
        {done === todos.length && todos.length > 0 && (
          <span className="badge badge-green">All done! 🎉</span>
        )}
      </div>
    </div>
  );
}
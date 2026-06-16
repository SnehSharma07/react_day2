import { useState } from 'react'

const FEATURES = [
  { key: "darkMode",   label: "Dark mode",     desc: "Switch to dark color theme",   icon: "🌙", def: false },
  { key: "notifs",     label: "Notifications", desc: "Get in-app alerts",            icon: "🔔", def: true  },
  { key: "analytics", label: "Analytics",     desc: "Send usage data",              icon: "📊", def: false },
  { key: "autosave",  label: "Auto-save",     desc: "Save changes automatically",   icon: "💾", def: true  },
];

export default function Toggles() {
  const init = Object.fromEntries(FEATURES.map(f => [f.key, f.def]));
  const [state, setState] = useState(init);
  const toggle = k => setState(s => ({ ...s, [k]: !s[k] }));
  const onCount = Object.values(state).filter(Boolean).length;

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="card-label">02 · Toggle Switch</div>
        <span className={`badge ${onCount > 0 ? "badge-green" : "badge-gray"}`}>{onCount} active</span>
      </div>
      <div className="toggle-list">
        {FEATURES.map(f => (
          <div className="toggle-row" key={f.key}>
            <div className="toggle-icon">{f.icon}</div>
            <div className="toggle-label">
              <div className="toggle-name">{f.label}</div>
              <div className="toggle-desc">{f.desc}</div>
            </div>
            <button
              className={`switch ${state[f.key] ? "on" : "off"}`}
              onClick={() => toggle(f.key)}
              aria-label={`Toggle ${f.label}`}
            >
              <div className="switch-thumb" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
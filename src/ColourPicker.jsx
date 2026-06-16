import { useState } from 'react'

const COLORS = [
  { name: "Indigo",  hex: "#5B5BD6", light: "#EEF2FF" },
  { name: "Violet",  hex: "#7C3AED", light: "#F5F3FF" },
  { name: "Teal",    hex: "#0D9488", light: "#F0FDFA" },
  { name: "Rose",    hex: "#E11D48", light: "#FFF1F2" },
  { name: "Amber",   hex: "#D97706", light: "#FFFBEB" },
  { name: "Sky",     hex: "#0284C7", light: "#F0F9FF" },
  { name: "Emerald", hex: "#059669", light: "#ECFDF5" },
  { name: "Fuchsia", hex: "#C026D3", light: "#FDF4FF" },
];

export default function ColorPicker() {
  const [active, setActive] = useState(COLORS[0]);
  return (
    <div className="card">
      <div className="card-label">03 · Color Picker</div>
      <div className="color-preview" style={{ background: active.light }}>
        <div className="color-chip">{active.hex}</div>
      </div>
      <div>
        <div style={{ fontSize: ".72rem", color: "var(--txt3)", marginBottom: 10 }}>
          Selected: <strong style={{ color: "var(--txt)" }}>{active.name}</strong>
        </div>
        <div className="swatch-grid">
          {COLORS.map(c => (
            <div
              key={c.hex}
              className={`swatch ${active.hex === c.hex ? "active" : ""}`}
              style={{ background: c.hex }}
              onClick={() => setActive(c)}
              title={c.name}
            />
          ))}
        </div>
      </div>
      <div style={{
        padding: "12px 16px", borderRadius: "var(--radius-xs)",
        background: active.light, border: `1px solid ${active.hex}30`,
        fontSize: ".8rem", color: "var(--txt2)",
      }}>
        <span style={{ color: active.hex, fontWeight: 600 }}>●</span>{" "}
        <span style={{ color: active.hex }}>{active.name}</span> is your active selection
      </div>
    </div>
  );
}
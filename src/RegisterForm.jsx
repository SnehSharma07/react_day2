import { useState } from 'react'

const EMPTY = { firstName: "", lastName: "", email: "", role: "", bio: "", newsletter: false };

export default function RegistrationForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.email.trim())     e.email     = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.role)             e.role      = "Please choose a role";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  const reset = () => { setForm(EMPTY); setErrors({}); setSubmitted(false); };

  const previewFields = [
    ["firstName", form.firstName || "—"],
    ["lastName",  form.lastName  || "—"],
    ["email",     form.email     || "—"],
    ["role",      form.role      || "—"],
  ];

  return (
    <div className="form-shell">
      <div className="form-head">
        <div className="form-head-text">
          <div className="form-title">Create your account</div>
          <div className="form-subtitle">All fields marked as required must be filled in</div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
          <span className="badge badge-gray" style={{ fontSize: ".7rem" }}>useState</span>
          <span className="badge badge-gray" style={{ fontSize: ".7rem" }}>validation</span>
        </div>
      </div>

      {submitted ? (
        <>
          <div className="success-banner">
            <div className="success-icon">✓</div>
            <div>
              <div className="success-title">Account created successfully!</div>
              <div className="success-msg">
                Welcome, {form.firstName} {form.lastName}. We'll send a confirmation to {form.email}.
              </div>
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-ghost" onClick={reset}>← Start over</button>
          </div>
        </>
      ) : (
        <>
          <div className="form-body">
            <div className="form-grid">
              <div className="form-field">
                <label className="form-label">First Name <span style={{color:"var(--red)"}}>*</span></label>
                <input className={`form-input${errors.firstName ? " err" : ""}`} placeholder="Jane" value={form.firstName} onChange={e => set("firstName", e.target.value)} />
                {errors.firstName && <span className="form-err">⚠ {errors.firstName}</span>}
              </div>
              <div className="form-field">
                <label className="form-label">Last Name <span style={{color:"var(--red)"}}>*</span></label>
                <input className={`form-input${errors.lastName ? " err" : ""}`} placeholder="Doe" value={form.lastName} onChange={e => set("lastName", e.target.value)} />
                {errors.lastName && <span className="form-err">⚠ {errors.lastName}</span>}
              </div>
              <div className="form-field full">
                <label className="form-label">Email Address <span style={{color:"var(--red)"}}>*</span></label>
                <input type="email" className={`form-input${errors.email ? " err" : ""}`} placeholder="jane@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
                {errors.email && <span className="form-err">⚠ {errors.email}</span>}
              </div>
              <div className="form-field full">
                <label className="form-label">Role <span style={{color:"var(--red)"}}>*</span></label>
                <select className={`form-input${errors.role ? " err" : ""}`} value={form.role} onChange={e => set("role", e.target.value)}>
                  <option value="">Select your role…</option>
                  <option value="Student">Student</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Other">Other</option>
                </select>
                {errors.role && <span className="form-err">⚠ {errors.role}</span>}
              </div>
              <div className="form-field full">
                <label className="form-label">Short Bio <span style={{color:"var(--txt3)", fontWeight:400}}>optional</span></label>
                <textarea className="form-input" rows={3} placeholder="Tell us a bit about yourself…" value={form.bio} onChange={e => set("bio", e.target.value)} />
              </div>
              <div className="form-field full" style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: "12px 14px", background: "var(--surface2)", borderRadius: "var(--radius-xs)" }}>
                <div
                  className={`checkbox ${form.newsletter ? "checked" : ""}`}
                  style={{ width: 18, height: 18 }}
                  onClick={() => set("newsletter", !form.newsletter)}
                >
                  {form.newsletter && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <div onClick={() => set("newsletter", !form.newsletter)} style={{ cursor: "pointer" }}>
                  <div style={{ fontSize: ".875rem", fontWeight: 500, color: "var(--txt)" }}>Subscribe to newsletter</div>
                  <div style={{ fontSize: ".75rem", color: "var(--txt2)" }}>Get weekly React tips and tutorials</div>
                </div>
              </div>
              <div className="form-field full">
                <div className="form-preview">
                  <div className="preview-header">Live state preview</div>
                  {previewFields.map(([k, v]) => (
                    <div className="preview-row" key={k}>
                      <span className="preview-key">{k}</span>
                      <span className="preview-val">{v}</span>
                    </div>
                  ))}
                  <div className="preview-row">
                    <span className="preview-key">newsletter</span>
                    <span className="preview-val">{String(form.newsletter)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-foot">
            <button className="btn btn-ghost" onClick={reset}>Clear all</button>
            <button className="btn btn-primary" onClick={submit}>Create account →</button>
          </div>
        </>
      )}
    </div>
  );
}
import { useState, useCallback } from "react";

const SEGMENTS = [
  { id: "churn",     label: "Reducing Employee Churn",   icon: "🔄", accentColor: "#ef4444" },
  { id: "training",  label: "Cutting Training Costs",    icon: "💰", accentColor: "#f59e0b" },
  { id: "lms",       label: "Adding AI to Our LMS",      icon: "🧩", accentColor: "#6366f1" },
  { id: "retention", label: "Capturing Expert Knowledge", icon: "🧠", accentColor: "#0d6b4f" },
];

const BENEFITS = [
  "Insights from retired industry pros on what actually works in on-the-job training",
  "Actionable playbooks — not theory — delivered every Tuesday",
  "Early access to ProMentra™ pilots & partner pricing",
];

function getSegBtnStyle(active, accent) {
  return {
    padding: "14px 14px", borderRadius: "10px",
    border: active ? `2px solid ${accent}` : "2px solid #e2e8f0",
    background: active ? `${accent}0D` : "#fafafa",
    cursor: "pointer", fontSize: "13px", fontWeight: active ? 700 : 500,
    color: active ? accent : "#475569", fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.15s ease", textAlign: "left",
    display: "flex", alignItems: "center", gap: "8px",
  };
}

function getCtaStyle(ok, hov) {
  return {
    padding: "14px 24px",
    background: ok ? (hov ? "#0b4d3a" : "#0d6b4f") : "#94a3b8",
    color: "#fff", border: "none", borderRadius: "8px",
    fontSize: "15px", fontWeight: 700,
    cursor: ok ? "pointer" : "default",
    fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap",
    transition: "all 0.2s ease",
    transform: hov && ok ? "translateY(-1px)" : "none",
    boxShadow: hov && ok ? "0 8px 20px rgba(13,107,79,0.3)" : "none",
  };
}

// ── Original Version ──
function Original() {
  const [sel, setSel] = useState([]);
  const [email, setEmail] = useState("");
  const [hov, setHov] = useState(false);
  const toggle = (id) => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const ok = sel.length > 0 && email.length > 0;

  return (
    <div style={{
      background: "#fff", borderRadius: "16px", padding: "36px 32px",
      border: "1px solid #e2e8f0", boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <h3 style={{
        color: "#0f172a", fontSize: "24px", fontWeight: 700,
        margin: "0 0 4px", fontFamily: "'Instrument Serif', Georgia, serif",
      }}>
        Which challenge keeps you up at night?
      </h3>
      <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 22px" }}>
        Pick yours — we'll send only what helps.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "22px" }}>
        {SEGMENTS.map(s => (
          <button key={s.id} onClick={() => toggle(s.id)} style={getSegBtnStyle(sel.includes(s.id), s.accentColor)}>
            <span style={{ fontSize: "18px" }}>{s.icon}</span>{s.label}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px" }}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com"
            style={{ padding: "14px 18px", fontSize: "15px", border: "1px solid #d1d5db", borderRadius: "8px",
              background: "#fff", color: "#1a1a2e", outline: "none", width: "100%",
              fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" }} />
        </div>
        <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={getCtaStyle(ok, hov)}>
          Send My Insights
        </button>
      </div>
    </div>
  );
}

// ── Benefit-Driven Variant ──
function BenefitVariant() {
  const [sel, setSel] = useState([]);
  const [email, setEmail] = useState("");
  const [hov, setHov] = useState(false);
  const toggle = (id) => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const ok = sel.length > 0 && email.length > 0;

  return (
    <div style={{
      background: "#fff", borderRadius: "16px", padding: "40px 36px 36px",
      border: "1px solid #e2e8f0", boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Eyebrow */}
      <div style={{
        display: "inline-block", fontSize: "11px", fontWeight: 700,
        letterSpacing: "0.08em", textTransform: "uppercase",
        color: "#0d6b4f", background: "#ecfdf5",
        padding: "4px 12px", borderRadius: "20px", marginBottom: "14px",
      }}>
        Free Weekly Newsletter
      </div>

      {/* Headline */}
      <h3 style={{
        color: "#0f172a", fontSize: "26px", fontWeight: 700,
        margin: "0 0 6px", fontFamily: "'Instrument Serif', Georgia, serif", lineHeight: 1.2,
      }}>
        The training insights your competitors aren't reading yet.
      </h3>
      <p style={{ color: "#64748b", fontSize: "15px", margin: "0 0 20px", lineHeight: 1.5 }}>
        Every Tuesday, get one email with the strategies workforce leaders are using to solve the skilled-labor shortage with AI.
      </p>

      {/* Benefits */}
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {BENEFITS.map((b, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#334155", lineHeight: 1.5 }}>
            <span style={{
              flexShrink: 0, width: "20px", height: "20px", borderRadius: "50%",
              background: "#ecfdf5", color: "#0d6b4f",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: 700, marginTop: "1px",
            }}>✓</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <hr style={{ height: "1px", background: "#e2e8f0", margin: "0 0 22px", border: "none" }} />

      {/* Segment Selection */}
      <p style={{ fontSize: "13px", fontWeight: 600, color: "#475569", margin: "0 0 10px" }}>
        Tailor my insights to:
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "22px" }}>
        {SEGMENTS.map(s => (
          <button key={s.id} onClick={() => toggle(s.id)} style={getSegBtnStyle(sel.includes(s.id), s.accentColor)}>
            <span style={{ fontSize: "18px" }}>{s.icon}</span>{s.label}
          </button>
        ))}
      </div>

      {/* Email + CTA */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px" }}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com"
            style={{ padding: "14px 18px", fontSize: "15px", border: "1px solid #d1d5db", borderRadius: "8px",
              background: "#fff", color: "#1a1a2e", outline: "none", width: "100%",
              fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" }} />
        </div>
        <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={getCtaStyle(ok, hov)}>
          Send My Insights
        </button>
      </div>

      <p style={{ color: "#94a3b8", fontSize: "12px", margin: "12px 0 0", textAlign: "center" }}>
        One email per week. No spam. Unsubscribe in one click.
      </p>
    </div>
  );
}

// ── Showcase ──
export default function Compare() {
  const [view, setView] = useState("benefit");

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "'DM Sans', sans-serif", padding: "32px 20px" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        {/* Toggle */}
        <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "28px",
          background: "#e2e8f0", borderRadius: "10px", padding: "4px", maxWidth: "360px", margin: "0 auto 28px" }}>
          {[
            { id: "original", label: "Original" },
            { id: "benefit", label: "✨ Benefit-Driven" },
          ].map(t => (
            <button key={t.id} onClick={() => setView(t.id)}
              style={{
                flex: 1, padding: "10px 16px", borderRadius: "8px", border: "none",
                background: view === t.id ? "#0f172a" : "transparent",
                color: view === t.id ? "#fff" : "#475569",
                fontSize: "14px", fontWeight: view === t.id ? 700 : 500,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s ease",
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Card */}
        {view === "original" ? <Original /> : <BenefitVariant />}

        {/* Annotation */}
        <div style={{
          marginTop: "24px", padding: "20px 24px", background: "#fff",
          borderRadius: "12px", border: "1px solid #e2e8f0",
        }}>
          {view === "original" ? (
            <>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a", marginBottom: "6px" }}>
                Original — Challenge-First
              </div>
              <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>
                Leads with the visitor's pain point. Quick and low-friction, but doesn't answer <em>"what's in it for me?"</em> before asking for the email.
              </p>
            </>
          ) : (
            <>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a", marginBottom: "6px" }}>
                Benefit-Driven — Value First, Then Segment
              </div>
              <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6 }}>
                Answers "why subscribe?" upfront with three concrete benefits (case studies, playbooks, early access) before asking them to self-segment. The eyebrow badge, competitive-angle headline, and privacy reassurance reduce friction for visitors who aren't yet sold on giving their email.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

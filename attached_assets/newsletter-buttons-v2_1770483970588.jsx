import { useState } from "react";

const buttonData = [
  {
    id: 1,
    label: "Churn Cost Calculator Hook",
    target: "Cleaning Companies",
    headline: "Every Quit Costs You $4,700",
    subtext: "Get our free calculator + weekly tips on cutting new-hire ramp-up time in half.",
    cta: "Show Me the Numbers",
    style: "calculator",
    placement: "Hero banner / Landing page",
    why: "Leads with a concrete dollar figure that cleaning company owners feel immediately. The calculator lead magnet gives them a personalized reason to open every email.",
  },
  {
    id: 2,
    label: "LMS Partnership Pitch",
    target: "LMS / Training Companies",
    headline: "Your LMS Delivers Content. We Deliver Mentors.",
    subtext: "See how AI mentorship plugs into existing training platforms — case studies + integration roadmap, monthly.",
    cta: "Get the Integration Brief",
    style: "lms",
    placement: "Partner page / Sidebar on blog",
    why: "Positions ProMentra as complementary, not competitive. 'Integration Brief' signals technical depth that LMS product teams want.",
  },
  {
    id: 3,
    label: "Exit-Intent — Cleaning Segment",
    target: "Cleaning Companies",
    headline: "Still losing good cleaners in the first 90 days?",
    subtext: "Join 500+ facility managers getting proven retention playbooks every Tuesday.",
    cta: "Fix My Turnover →",
    style: "exit",
    placement: "Exit-intent popup",
    why: "The '90 days' specificity mirrors actual cleaning industry churn windows. 'Fix My Turnover' is first-person, action-urgent language.",
  },
  {
    id: 4,
    label: "Segmented by Role",
    target: "Both Segments",
    headline: "Which challenge keeps you up at night?",
    subtext: "Pick yours — we'll send only what helps.",
    cta: "Send My Insights",
    style: "segmented",
    placement: "Dedicated signup page",
    why: "Self-segmentation lets you route cleaning prospects vs. LMS prospects into different nurture tracks from day one, increasing relevance and conversion.",
  },
  {
    id: 5,
    label: "Minimal Footer — Industry Proof",
    target: "Both Segments",
    headline: "Trusted by teams that can't afford bad training.",
    subtext: "One email a week. Real ROI data from cleaning, manufacturing & trades.",
    cta: "Join the Briefing",
    style: "footer",
    placement: "Persistent site footer",
    why: "'Can't afford bad training' resonates with both cost-conscious cleaning firms and quality-focused LMS buyers. Industry-specific name-drops build credibility.",
  },
];

function EmailInput({ dark, value, onChange, placeholder }) {
  return (
    <input
      type="email"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "name@company.com"}
      style={{
        padding: "14px 18px",
        fontSize: "15px",
        border: dark ? "1px solid rgba(255,255,255,0.2)" : "1px solid #d1d5db",
        borderRadius: "8px",
        background: dark ? "rgba(255,255,255,0.08)" : "#fff",
        color: dark ? "#fff" : "#1a1a2e",
        outline: "none",
        width: "100%",
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: "0.01em",
        boxSizing: "border-box",
      }}
    />
  );
}

// ── BUTTON 1: Churn Cost Calculator Hook ──
function CalculatorButton() {
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1a0a0a 0%, #2d1216 50%, #1a0a0a 100%)",
        borderRadius: "16px",
        padding: "40px 36px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, transparent, #ef4444, #f59e0b, transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-60px",
          right: "-30px",
          width: "180px",
          height: "180px",
          background: "radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(239,68,68,0.12)",
            color: "#fca5a5",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "5px 14px",
            borderRadius: "20px",
            marginBottom: "16px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          <span style={{ fontSize: "13px" }}>📉</span> Free Calculator
        </div>
        <h2
          style={{
            color: "#fef2f2",
            fontSize: "30px",
            fontWeight: 800,
            lineHeight: 1.15,
            margin: "0 0 4px",
            fontFamily: "'Instrument Serif', Georgia, serif",
            letterSpacing: "-0.01em",
          }}
        >
          Every Quit Costs You{" "}
          <span style={{ color: "#f87171" }}>$4,700</span>
        </h2>
        <p
          style={{
            color: "#a8a29e",
            fontSize: "15px",
            lineHeight: 1.6,
            margin: "0 0 26px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Get our free calculator + weekly tips on cutting new-hire ramp-up time in half.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 220px" }}>
            <EmailInput dark value={email} onChange={setEmail} />
          </div>
          <button
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              padding: "14px 26px",
              background: hover
                ? "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)"
                : "linear-gradient(135deg, #ef4444 0%, #f87171 100%)",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
              transform: hover ? "translateY(-1px)" : "none",
              boxShadow: hover
                ? "0 8px 24px rgba(239,68,68,0.4)"
                : "0 4px 12px rgba(239,68,68,0.25)",
            }}
          >
            Show Me the Numbers
          </button>
        </div>
      </div>
    </div>
  );
}

// ── BUTTON 2: LMS Partnership Pitch ──
function LmsButton() {
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "36px 32px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "4px",
          background: "linear-gradient(180deg, #6366f1, #8b5cf6)",
        }}
      />
      <div style={{ paddingLeft: "8px" }}>
        <div
          style={{
            display: "inline-block",
            background: "#eef2ff",
            color: "#6366f1",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "5px 12px",
            borderRadius: "20px",
            marginBottom: "14px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          For LMS &amp; Training Providers
        </div>
        <h2
          style={{
            color: "#0f172a",
            fontSize: "24px",
            fontWeight: 700,
            lineHeight: 1.25,
            margin: "0 0 4px",
            fontFamily: "'Instrument Serif', Georgia, serif",
          }}
        >
          Your LMS Delivers Content.{" "}
          <span style={{ color: "#6366f1" }}>We Deliver Mentors.</span>
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            lineHeight: 1.6,
            margin: "0 0 24px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          See how AI mentorship plugs into existing training platforms — case studies + integration roadmap, monthly.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 220px" }}>
            <EmailInput value={email} onChange={setEmail} placeholder="you@lmscompany.com" />
          </div>
          <button
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              padding: "14px 24px",
              background: hover
                ? "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)"
                : "linear-gradient(135deg, #6366f1 0%, #818cf8 100%)",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
              transform: hover ? "translateY(-1px)" : "none",
              boxShadow: hover
                ? "0 8px 20px rgba(99,102,241,0.35)"
                : "0 4px 12px rgba(99,102,241,0.2)",
            }}
          >
            Get the Integration Brief
          </button>
        </div>
      </div>
    </div>
  );
}

// ── BUTTON 3: Exit-Intent — Cleaning Segment ──
function ExitButton() {
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        padding: "44px 40px",
        boxShadow: "0 25px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.04)",
        maxWidth: "440px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "16px",
          right: "20px",
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          background: "#f1f5f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#94a3b8",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        ✕
      </div>
      <div
        style={{
          fontSize: "36px",
          marginBottom: "12px",
        }}
      >
        🚪
      </div>
      <h2
        style={{
          fontSize: "26px",
          fontWeight: 700,
          color: "#0f172a",
          margin: "0 0 8px",
          fontFamily: "'Instrument Serif', Georgia, serif",
          lineHeight: 1.2,
        }}
      >
        Still losing good cleaners in the first{" "}
        <span
          style={{
            background: "linear-gradient(transparent 60%, #fde68a 60%)",
            padding: "0 2px",
          }}
        >
          90 days
        </span>
        ?
      </h2>
      <p
        style={{
          color: "#64748b",
          fontSize: "15px",
          lineHeight: 1.6,
          margin: "0 0 28px",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Join <strong style={{ color: "#0f172a" }}>500+ facility managers</strong> getting proven retention playbooks every Tuesday.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <EmailInput value={email} onChange={setEmail} />
        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            padding: "16px 28px",
            background: hover
              ? "linear-gradient(135deg, #b45309 0%, #d97706 100%)"
              : "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: "0.02em",
            transition: "all 0.2s ease",
            transform: hover ? "translateY(-1px)" : "none",
            boxShadow: hover
              ? "0 8px 20px rgba(217,119,6,0.4)"
              : "0 4px 12px rgba(217,119,6,0.25)",
          }}
        >
          Fix My Turnover →
        </button>
      </div>
      <p
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          textAlign: "center",
          margin: "16px 0 0",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        One email per week. Unsubscribe anytime. No spam, ever.
      </p>
    </div>
  );
}

// ── BUTTON 4: Segmented by Role ──
function SegmentedButton() {
  const [selected, setSelected] = useState([]);
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);

  const segments = [
    { id: "churn", label: "Reducing Employee Churn", icon: "🔄", color: "#ef4444" },
    { id: "training", label: "Cutting Training Costs", icon: "💰", color: "#f59e0b" },
    { id: "lms", label: "Adding AI to Our LMS", icon: "🧩", color: "#6366f1" },
    { id: "retention", label: "Capturing Expert Knowledge", icon: "🧠", color: "#0d6b4f" },
  ];

  const toggle = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "36px 32px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
      }}
    >
      <h3
        style={{
          color: "#0f172a",
          fontSize: "24px",
          fontWeight: 700,
          margin: "0 0 4px",
          fontFamily: "'Instrument Serif', Georgia, serif",
        }}
      >
        Which challenge keeps you up at night?
      </h3>
      <p
        style={{
          color: "#64748b",
          fontSize: "14px",
          margin: "0 0 22px",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Pick yours — we'll send only what helps.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "22px",
        }}
      >
        {segments.map((s) => {
          const active = selected.includes(s.id);
          return (
            <button
              key={s.id}
              onClick={() => toggle(s.id)}
              style={{
                padding: "16px 14px",
                borderRadius: "10px",
                border: active ? `2px solid ${s.color}` : "2px solid #e2e8f0",
                background: active ? `${s.color}0D` : "#fafafa",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: active ? 700 : 500,
                color: active ? s.color : "#475569",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.15s ease",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "18px" }}>{s.icon}</span>
              {s.label}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px" }}>
          <EmailInput value={email} onChange={setEmail} />
        </div>
        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            padding: "14px 24px",
            background:
              selected.length > 0
                ? hover
                  ? "#0b4d3a"
                  : "#0d6b4f"
                : "#94a3b8",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: 700,
            cursor: selected.length > 0 ? "pointer" : "default",
            fontFamily: "'DM Sans', sans-serif",
            whiteSpace: "nowrap",
            transition: "all 0.2s ease",
            transform: hover && selected.length > 0 ? "translateY(-1px)" : "none",
            boxShadow:
              hover && selected.length > 0
                ? "0 8px 20px rgba(13,107,79,0.3)"
                : "none",
          }}
        >
          Send My Insights
        </button>
      </div>
    </div>
  );
}

// ── BUTTON 5: Minimal Footer — Industry Proof ──
function FooterButton() {
  const [email, setEmail] = useState("");
  const [hover, setHover] = useState(false);
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        padding: "36px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "32px",
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: "0 1 360px" }}>
        <h4
          style={{
            color: "#f1f5f9",
            fontSize: "18px",
            fontWeight: 600,
            margin: "0 0 6px",
            fontFamily: "'Instrument Serif', Georgia, serif",
            letterSpacing: "0.01em",
          }}
        >
          Trusted by teams that can't afford bad training.
        </h4>
        <p
          style={{
            color: "#64748b",
            fontSize: "13px",
            margin: 0,
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.5,
          }}
        >
          One email a week. Real ROI data from cleaning, manufacturing &amp; trades.
        </p>
      </div>
      <div style={{ display: "flex", gap: "10px", flex: "1 1 300px" }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@company.com"
          style={{
            padding: "12px 16px",
            fontSize: "14px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "6px",
            background: "rgba(255,255,255,0.06)",
            color: "#fff",
            outline: "none",
            flex: 1,
            fontFamily: "'DM Sans', sans-serif",
            boxSizing: "border-box",
          }}
        />
        <button
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            padding: "12px 22px",
            background: hover ? "rgba(13,107,79,0.9)" : "rgba(13,107,79,0.7)",
            color: "#ecfdf5",
            border: "1px solid rgba(13,107,79,0.5)",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            whiteSpace: "nowrap",
            transition: "all 0.2s ease",
            letterSpacing: "0.02em",
          }}
        >
          Join the Briefing
        </button>
      </div>
    </div>
  );
}

// ── MAIN SHOWCASE ──
export default function NewsletterShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const current = buttonData[activeTab];

  const targetColors = {
    "Cleaning Companies": { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    "LMS / Training Companies": { bg: "#eef2ff", text: "#6366f1", border: "#c7d2fe" },
    "Both Segments": { bg: "#ecfdf5", text: "#0d6b4f", border: "#a7f3d0" },
  };
  const tc = targetColors[current.target];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "'DM Sans', sans-serif",
        padding: "32px 20px",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap"
        rel="stylesheet"
      />

      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 800,
              color: "#0f172a",
              margin: "0 0 6px",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Newsletter CTAs — Prospect Targeted
          </h1>
          <p style={{ color: "#64748b", fontSize: "15px", margin: 0 }}>
            5 designs for{" "}
            <strong style={{ color: "#0d6b4f" }}>workforcementor.com</strong>
            {" "}· Cleaning Co's & LMS Partners
          </p>
        </div>

        {/* Tab Navigation */}
        <div
          style={{
            display: "flex",
            gap: "6px",
            marginBottom: "28px",
            overflowX: "auto",
            paddingBottom: "4px",
          }}
        >
          {buttonData.map((b, i) => (
            <button
              key={b.id}
              onClick={() => setActiveTab(i)}
              style={{
                padding: "10px 16px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === i ? "#0f172a" : "#e2e8f0",
                color: activeTab === i ? "#fff" : "#475569",
                fontSize: "13px",
                fontWeight: activeTab === i ? 700 : 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.15s ease",
              }}
            >
              #{b.id}
            </button>
          ))}
        </div>

        {/* Info Bar */}
        <div
          style={{
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "20px 24px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "4px",
            }}
          >
            <span
              style={{
                fontSize: "17px",
                fontWeight: 700,
                color: "#0f172a",
              }}
            >
              {current.label}
            </span>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: tc.text,
                background: tc.bg,
                border: `1px solid ${tc.border}`,
                padding: "4px 12px",
                borderRadius: "20px",
                letterSpacing: "0.02em",
              }}
            >
              {current.target}
            </span>
          </div>
          <div
            style={{
              fontSize: "12px",
              color: "#94a3b8",
              marginBottom: "10px",
              fontWeight: 500,
            }}
          >
            📍 {current.placement}
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#64748b",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#475569" }}>Why it converts:</strong>{" "}
            {current.why}
          </p>
        </div>

        {/* Live Preview */}
        <div
          style={{
            background: activeTab === 4 ? "transparent" : "#f1f5f9",
            borderRadius: "16px",
            padding: activeTab === 4 ? "0" : "24px",
            border: activeTab === 4 ? "none" : "1px dashed #cbd5e1",
          }}
        >
          {activeTab === 0 && <CalculatorButton />}
          {activeTab === 1 && <LmsButton />}
          {activeTab === 2 && <ExitButton />}
          {activeTab === 3 && <SegmentedButton />}
          {activeTab === 4 && <FooterButton />}
        </div>

        {/* CTA text reference */}
        <div
          style={{
            marginTop: "20px",
            padding: "16px 20px",
            background: "#fff",
            borderRadius: "10px",
            border: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            Button Text
          </span>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#0f172a",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            "{current.cta}"
          </span>
        </div>
      </div>
    </div>
  );
}

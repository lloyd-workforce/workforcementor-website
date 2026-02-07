import React, { useState, useCallback } from "react";

/* ──────────────────────────────────────────────────────────────
 *  NewsletterSegmentedBenefit
 *  Variant that leads with subscriber value proposition
 *  before asking for segment selection.
 * ────────────────────────────────────────────────────────────── */

interface Segment {
  id: string;
  label: string;
  icon: string;
  accentColor: string;
}

interface SubscribePayload {
  email: string;
  segments: string[];
}

interface Props {
  onSubscribe?: (payload: SubscribePayload) => void | Promise<void>;
  className?: string;
}

const SEGMENTS: Segment[] = [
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

const styles = {
  wrapper: {
    background: "#fff",
    borderRadius: "16px",
    padding: "40px 36px 36px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
    fontFamily: "'DM Sans', sans-serif",
    maxWidth: "580px",
  } as React.CSSProperties,

  eyebrow: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    color: "#0d6b4f",
    background: "#ecfdf5",
    padding: "4px 12px",
    borderRadius: "20px",
    marginBottom: "14px",
  } as React.CSSProperties,

  heading: {
    color: "#0f172a",
    fontSize: "26px",
    fontWeight: 700,
    margin: "0 0 6px",
    fontFamily: "'Instrument Serif', Georgia, serif",
    lineHeight: 1.2,
  } as React.CSSProperties,

  subtext: {
    color: "#64748b",
    fontSize: "15px",
    margin: "0 0 20px",
    lineHeight: 1.5,
  } as React.CSSProperties,

  benefitList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 24px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  } as React.CSSProperties,

  benefitItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    fontSize: "14px",
    color: "#334155",
    lineHeight: 1.5,
  } as React.CSSProperties,

  checkIcon: {
    flexShrink: 0,
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    background: "#ecfdf5",
    color: "#0d6b4f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
    marginTop: "1px",
  } as React.CSSProperties,

  divider: {
    height: "1px",
    background: "#e2e8f0",
    margin: "0 0 22px",
    border: "none",
  } as React.CSSProperties,

  segmentLabel: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#475569",
    margin: "0 0 10px",
  } as React.CSSProperties,

  segmentGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "22px",
  } as React.CSSProperties,

  formRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap" as const,
  } as React.CSSProperties,

  inputWrapper: {
    flex: "1 1 200px",
  } as React.CSSProperties,

  emailInput: {
    padding: "14px 18px",
    fontSize: "15px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    outline: "none",
    width: "100%",
    fontFamily: "'DM Sans', sans-serif",
    letterSpacing: "0.01em",
    boxSizing: "border-box" as const,
  } as React.CSSProperties,

  privacy: {
    color: "#94a3b8",
    fontSize: "12px",
    margin: "12px 0 0",
    textAlign: "center" as const,
  } as React.CSSProperties,

  successMessage: {
    textAlign: "center" as const,
    padding: "24px 0",
  },

  successIcon: {
    fontSize: "32px",
    marginBottom: "8px",
  },

  successHeading: {
    color: "#0d6b4f",
    fontSize: "18px",
    fontWeight: 700,
    margin: "0 0 4px",
  } as React.CSSProperties,

  successSubtext: {
    color: "#64748b",
    fontSize: "14px",
    margin: 0,
  } as React.CSSProperties,

  errorText: {
    color: "#ef4444",
    fontSize: "12px",
    margin: "8px 0 0",
  } as React.CSSProperties,
} as const;

function getSegmentStyle(active: boolean, accentColor: string): React.CSSProperties {
  return {
    padding: "14px 14px",
    borderRadius: "10px",
    border: active ? `2px solid ${accentColor}` : "2px solid #e2e8f0",
    background: active ? `${accentColor}0D` : "#fafafa",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: active ? 700 : 500,
    color: active ? accentColor : "#475569",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.15s ease",
    textAlign: "left",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };
}

function getCtaStyle(enabled: boolean, hovered: boolean): React.CSSProperties {
  return {
    padding: "14px 24px",
    background: enabled
      ? hovered ? "#0b4d3a" : "#0d6b4f"
      : "#94a3b8",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 700,
    cursor: enabled ? "pointer" : "default",
    fontFamily: "'DM Sans', sans-serif",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease",
    transform: hovered && enabled ? "translateY(-1px)" : "none",
    boxShadow: hovered && enabled ? "0 8px 20px rgba(13,107,79,0.3)" : "none",
  };
}

const NewsletterSegmentedBenefit: React.FC<Props> = ({ onSubscribe, className }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [email, setEmail] = useState<string>("");
  const [ctaHover, setCtaHover] = useState<boolean>(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const canSubmit = selected.length > 0 && email.trim().length > 0 && status !== "submitting";

  const toggleSegment = useCallback((id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!canSubmit) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      if (onSubscribe) {
        await onSubscribe({ email: email.trim(), segments: selected });
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }, [canSubmit, email, selected, onSubscribe]);

  if (status === "success") {
    return (
      <div style={styles.wrapper} className={className}>
        <div style={styles.successMessage}>
          <div style={styles.successIcon}>✅</div>
          <h3 style={styles.successHeading}>You're in!</h3>
          <p style={styles.successSubtext}>
            Your first issue arrives Tuesday. Check your inbox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper} className={className}>
      {/* ── Value Proposition ── */}
      <div style={styles.eyebrow}>Free Weekly Newsletter</div>
      <h3 style={styles.heading}>
        The training insights your competitors aren't reading yet.
      </h3>
      <p style={styles.subtext}>
        Every Tuesday, get one email with the strategies workforce leaders are
        using to solve the skilled-labor shortage with AI.
      </p>

      {/* ── Benefit Bullets ── */}
      <ul style={styles.benefitList}>
        {BENEFITS.map((b, i) => (
          <li key={i} style={styles.benefitItem}>
            <span style={styles.checkIcon} aria-hidden="true">✓</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <hr style={styles.divider} />

      {/* ── Segment Selection ── */}
      <p style={styles.segmentLabel}>Tailor my insights to:</p>
      <div style={styles.segmentGrid}>
        {SEGMENTS.map((seg) => {
          const active = selected.includes(seg.id);
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => toggleSegment(seg.id)}
              style={getSegmentStyle(active, seg.accentColor)}
              aria-pressed={active}
              aria-label={`${seg.label}${active ? " (selected)" : ""}`}
            >
              <span style={{ fontSize: "18px" }} aria-hidden="true">
                {seg.icon}
              </span>
              {seg.label}
            </button>
          );
        })}
      </div>

      {/* ── Email + CTA ── */}
      <div style={styles.formRow}>
        <div style={styles.inputWrapper}>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
            placeholder="name@company.com"
            aria-label="Email address"
            style={styles.emailInput}
          />
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          onMouseEnter={() => setCtaHover(true)}
          onMouseLeave={() => setCtaHover(false)}
          disabled={!canSubmit}
          style={getCtaStyle(canSubmit, ctaHover)}
          aria-label="Subscribe to newsletter"
        >
          {status === "submitting" ? "Sending…" : "Send My Insights"}
        </button>
      </div>

      {status === "error" && errorMsg && (
        <p style={styles.errorText} role="alert">{errorMsg}</p>
      )}

      <p style={styles.privacy}>
        One email per week. No spam. Unsubscribe in one click.
      </p>
    </div>
  );
};

export default NewsletterSegmentedBenefit;

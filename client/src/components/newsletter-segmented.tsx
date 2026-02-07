import { useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, RefreshCw, DollarSign, Puzzle, BookOpen, Check, Loader2 } from "lucide-react";

interface Segment {
  id: string;
  label: string;
  icon: typeof RefreshCw;
  activeClass: string;
  activeBg: string;
}

const SEGMENTS: Segment[] = [
  { id: "churn", label: "Reducing Employee Churn", icon: RefreshCw, activeClass: "border-red-500 text-red-600 dark:text-red-400", activeBg: "bg-red-50 dark:bg-red-950/30" },
  { id: "training", label: "Cutting Training Costs", icon: DollarSign, activeClass: "border-amber-500 text-amber-600 dark:text-amber-400", activeBg: "bg-amber-50 dark:bg-amber-950/30" },
  { id: "lms", label: "Adding AI to Our LMS", icon: Puzzle, activeClass: "border-indigo-500 text-indigo-600 dark:text-indigo-400", activeBg: "bg-indigo-50 dark:bg-indigo-950/30" },
  { id: "retention", label: "Capturing Expert Knowledge", icon: BookOpen, activeClass: "border-emerald-600 text-emerald-700 dark:text-emerald-400", activeBg: "bg-emerald-50 dark:bg-emerald-950/30" },
];

const BENEFITS = [
  "Insights from retired industry pros on what actually works in on-the-job training",
  "Actionable playbooks — not theory — delivered every Tuesday",
  "Early access to ProMentra\u2122 pilots & partner pricing",
];

export default function NewsletterSegmented() {
  const [selected, setSelected] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), segments: selected }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Something went wrong");
      }

      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }, [canSubmit, email, selected]);

  if (status === "success") {
    return (
      <Card className="max-w-xl mx-auto">
        <CardContent className="pt-8 pb-8 text-center">
          <CheckCircle className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold mb-1 text-emerald-700 dark:text-emerald-400" data-testid="text-newsletter-success">You're in!</h3>
          <p className="text-sm text-muted-foreground" data-testid="text-newsletter-success-detail">
            Your first issue arrives Tuesday. Check your inbox.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl mx-auto">
      <CardContent className="pt-10 pb-9 px-8 sm:px-10">
        <span
          className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full mb-4"
          data-testid="badge-newsletter-eyebrow"
        >
          Free Weekly Newsletter
        </span>

        <h3 className="text-2xl font-bold mb-2 leading-tight" data-testid="text-newsletter-heading">
          The training insights your competitors aren't reading yet.
        </h3>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
          Every Tuesday, get one email with the strategies workforce leaders are
          using to solve the skilled-labor shortage with AI.
        </p>

        <ul className="flex flex-col gap-3 mb-6">
          {BENEFITS.map((b, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-foreground/80 dark:text-foreground/70 leading-relaxed" data-testid={`text-benefit-${i}`}>
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mt-0.5">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <hr className="border-border mb-6" />

        <p className="text-sm font-semibold text-muted-foreground mb-3" data-testid="text-segment-label">
          Tailor my insights to:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {SEGMENTS.map((seg) => {
            const active = selected.includes(seg.id);
            const Icon = seg.icon;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => toggleSegment(seg.id)}
                className={`flex items-center gap-2 rounded-md border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${
                  active
                    ? `${seg.activeClass} ${seg.activeBg}`
                    : "border-border bg-muted/30 text-muted-foreground"
                }`}
                aria-pressed={active}
                aria-label={`${seg.label}${active ? " (selected)" : ""}`}
                data-testid={`button-segment-${seg.id}`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {seg.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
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
              data-testid="input-newsletter-email"
            />
          </div>
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="bg-emerald-700 whitespace-nowrap"
            aria-label="Subscribe to newsletter"
            data-testid="button-newsletter-submit"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Sending...
              </>
            ) : (
              "Send My Insights"
            )}
          </Button>
        </div>

        {status === "error" && errorMsg && (
          <p className="text-sm text-destructive mt-2" role="alert" data-testid="text-newsletter-error">
            {errorMsg}
          </p>
        )}

        <p className="text-xs text-muted-foreground mt-3 text-center" data-testid="text-newsletter-privacy">
          One email per week. No spam. Unsubscribe in one click.
        </p>
      </CardContent>
    </Card>
  );
}

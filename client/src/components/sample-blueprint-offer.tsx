import { FormEvent, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const SAMPLE_BLUEPRINT_DESCRIPTION =
  "See how I design an agentic AI app before a line of code is written: a 13-page sample blueprint for an AI tutoring planner, covering the three-agent design, human approval flow, student privacy (COPPA/FERPA), safeguards, staged build plan, and goal-by-goal acceptance tests.";

type Source = "home" | "sample-blueprint";

export function SampleBlueprintOffer({ source }: { source: Source }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/sample-blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          firstName: formData.get("firstName"),
          consent: formData.get("consent") === "on",
          website: formData.get("website"),
          source,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "I couldn't send the sample just now. Please try again.");
      form.reset();
      setStatus("success");
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "I couldn't send the sample just now. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section className="bg-[#0B1120] px-4 py-14 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-[#F0B93C]">Free sample blueprint</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Get a Free Sample Blueprint: AI Tutoring Planner</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{SAMPLE_BLUEPRINT_DESCRIPTION}</p>
        </div>

        <form onSubmit={submit} className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#111c2d] p-5 shadow-xl sm:p-8">
          <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
            <label htmlFor={`sample-website-${source}`}>Leave this field empty</label>
            <input id={`sample-website-${source}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-200 sm:col-span-2" htmlFor={`sample-email-${source}`}>
              Email <span className="text-[#F0B93C]">*</span>
              <input id={`sample-email-${source}`} name="email" type="email" required maxLength={254} autoComplete="email" className="mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none focus:ring-2 focus:ring-[#4C7FF0]" />
            </label>
            <label className="text-sm font-medium text-slate-200 sm:col-span-2" htmlFor={`sample-first-${source}`}>
              First name <span className="font-normal text-slate-400">(optional)</span>
              <input id={`sample-first-${source}`} name="firstName" type="text" maxLength={100} autoComplete="given-name" className="mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none focus:ring-2 focus:ring-[#4C7FF0]" />
            </label>
          </div>
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-300">
            <input name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#4C7FF0]" />
            <span>Send me occasional updates from Workforce Mentor.</span>
          </label>
          <Button type="submit" disabled={status === "submitting"} className="mt-6 w-full bg-[#4C7FF0] py-6 text-base font-semibold text-white hover:bg-blue-500 sm:w-auto sm:min-w-56">
            {status === "submitting" ? <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" />Sending sample…</> : <>Email me the sample <ArrowRight className="ml-2 h-4 w-4" /></>}
          </Button>
          <div aria-live="polite" className="mt-4 min-h-6 text-sm">
            {status === "success" && <p className="font-semibold text-emerald-300">Check your inbox — it&apos;s on its way.</p>}
            {status === "error" && <p role="alert" className="text-rose-300">{error || "I couldn't send the sample just now. Please try again."}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

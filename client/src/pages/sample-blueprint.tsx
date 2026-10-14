import { ArrowLeft } from "lucide-react";
import { SampleBlueprintOffer } from "@/components/sample-blueprint-offer";

export default function SampleBlueprintPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="/" className="text-lg font-bold text-[#0B1120] no-underline sm:text-xl">Workforce Mentor</a>
          <div className="flex items-center gap-3 text-sm sm:gap-6">
            <a href="/about" className="text-slate-600 hover:text-[#4C7FF0]">About</a>
            <a href="/portfolio" className="text-slate-600 hover:text-[#4C7FF0]">Portfolio</a>
            <a href="/blueprint" className="hidden text-slate-600 hover:text-[#4C7FF0] sm:inline">Design an Agentic AI App</a>
          </div>
        </nav>
      </header>
      <main>
        <section className="bg-[#0B1120] px-4 pb-2 pt-10 text-white sm:px-6 sm:pt-14">
          <div className="mx-auto max-w-4xl">
            <a href="/" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><ArrowLeft className="h-4 w-4" /> Workforce Mentor home</a>
            <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
              <img
                src="/assets/blueprint-ai-tutoring-planner-preview.png"
                alt="First page preview of the AI Tutoring Planner sample blueprint"
                className="mx-auto block max-h-[620px] w-full object-contain object-top"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>
        <SampleBlueprintOffer source="sample-blueprint" />
      </main>
      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
        <a href="/privacy" className="hover:text-[#4C7FF0]">Privacy Policy</a>
        <span className="mx-3">·</span>
        <a href="/" className="hover:text-[#4C7FF0]">Workforce Mentor</a>
      </footer>
    </div>
  );
}
